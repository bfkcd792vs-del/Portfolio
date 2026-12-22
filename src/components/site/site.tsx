"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";
import { scrollTo, startSmoothScroll } from "@/lib/scroll";
import type { Watch } from "@/lib/watch/create-watch";
import Album from "./album";
import Contact from "./contact";
import Cursor from "./cursor";
import Header from "./header";
import Path from "./path";
import Projects from "./projects";
import QuickLinks from "./quick-links";
import Tools from "./tools";

/** 0 = côté métier, 1 = côté passions */
export type Face = 0 | 1;

const LIFE_HASH = "#passions";
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Site = () => {
  const { t } = useLanguage();
  const canvas = useRef<HTMLCanvasElement>(null);
  const watch = useRef<Watch | null>(null);
  const busy = useRef(false);
  const target = useRef<Face>(0);
  const [selected, setSelected] = useState<Face>(0); // bouton actif, dès le clic
  const [face, setFace] = useState<Face>(0); // contenu affiché, à mi-rotation
  const [turning, setTurning] = useState(false);
  const [introGone, setIntroGone] = useState(false);
  const [away, setAway] = useState(false); // la page a quitté l'ouverture
  const [dark, setDark] = useState(false); // l'en-tête passe sur le bordeaux du bas de page
  const [ready, setReady] = useState(false);
  const [scalesOn, setScalesOn] = useState(false);
  const [watchFailed, setWatchFailed] = useState(false);

  const onScroll = useCallback(() => {
    const y = window.scrollY / window.innerHeight;
    const work = target.current === 0;
    setIntroGone(work && y > 0.1);
    setScalesOn(work && y > 0.24);
    setAway(y > 0.1);
    const contact = document.getElementById("contact");
    if (contact) {
      const top = contact.getBoundingClientRect().top / window.innerHeight;
      setDark(top < 0.04);
      contact.style.setProperty("--open", String(clamp((1 - top) / 0.75)));
    }
    watch.current?.explode(work && !prefersStill() ? clamp((y - 0.04) / 0.5) : 0);
  }, []);

  const turn = useCallback(
    async (to: Face) => {
      if (busy.current || to === target.current) return;
      busy.current = true;
      target.current = to;
      const wait = (ms: number) => new Promise((done) => setTimeout(done, prefersStill() ? 0 : ms));

      setSelected(to);
      setTurning(true);
      await wait(window.scrollY > window.innerHeight * 0.5 ? 450 : 0);
      scrollTo(0, true);
      watch.current?.explode(0);
      watch.current?.flip(to);
      await wait(900);
      setFace(to);
      setTurning(false);
      window.history.replaceState(null, "", to ? LIFE_HASH : window.location.pathname);
      await wait(950);
      busy.current = false;
      onScroll();
    },
    [onScroll]
  );

  useEffect(() => {
    let cancelled = false;
    let stop: (() => void) | undefined;
    import("@/lib/watch/create-watch")
      .then(({ createWatch }) => {
        if (cancelled || !canvas.current) return;
        const w = createWatch(canvas.current, { photo: "/assets/photos/gravure.jpg", still: prefersStill() });
        w.resize();
        stop = w.run();
        watch.current = w;
        setReady(true);
        if (target.current) w.flip(1);
      })
      .catch((error) => {
        console.warn("Montre 3D indisponible", error);
        if (!cancelled) {
          setWatchFailed(true);
          setReady(true);
        }
      });
    return () => {
      cancelled = true;
      stop?.();
      watch.current = null;
    };
  }, []);

  useEffect(startSmoothScroll, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      watch.current?.point((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, [onScroll]);

  useEffect(() => {
    if (window.location.hash === LIFE_HASH) turn(1);
  }, [turn]);

  return (
    <div className={`site${face ? " verso" : ""}${turning ? " turning" : ""}${ready ? " ready" : ""}`}>
      <Header away={away} dark={dark} selected={selected} face={face} onTurn={turn} />
      <main>
        <div className="stage">
          <div className="pin">
            <p className={`name m${introGone ? " gone" : ""}`} aria-hidden>
              <span><i>Victor</i></span>
              <span><i>Feneis</i></span>
            </p>
            {watchFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="watch" src="/assets/photos/gravure.jpg" alt="" style={{ objectFit: "contain" }} />
            ) : (
              <canvas
                ref={canvas}
                className="watch"
                role="img"
                aria-label={t.hero.watch}
                onClick={() => turn(target.current ? 0 : 1)}
              />
            )}
            <div className={`foot0${introGone ? " gone" : ""}`}>
              <p className="m">{face ? t.hero.life : t.hero.work}</p>
              <QuickLinks className="quick" />
            </div>
            {!face && (
              <ul className={`cap${scalesOn ? " on" : ""}`}>
                {t.scales.map(({ title, text }) => (
                  <li key={title}>
                    <h2>{title}</h2>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="face">
          {face ? (
            <Album />
          ) : (
            <>
              <Projects />
              <Path />
              <Tools />
            </>
          )}
        </div>
      </main>
      <Contact email={config.email} />
      <Cursor />
    </div>
  );
};

export default Site;
