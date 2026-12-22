import { useEffect, useRef } from "react";
import Image, { StaticImageData } from "next/image";
import { useLanguage } from "@/contexts/language";
import Reveal from "./reveal";
import engine from "../../../public/assets/photos/moteur.jpg";
import under from "../../../public/assets/photos/dessous.jpg";
import duo from "../../../public/assets/photos/duo.jpg";
import prize from "../../../public/assets/photos/prix.jpg";
import football from "../../../public/assets/photos/foot.jpg";
import mountain from "../../../public/assets/photos/ski.jpg";
import hiking from "../../../public/assets/photos/rando.jpg";
import photo from "../../../public/assets/photos/foret.jpg";

type Caption = { alt: string; title?: string; note?: string };

const Album = () => {
  const { t } = useLanguage();
  const album = useRef<HTMLElement>(null);

  // Noir et blanc, puis la couleur vient quand la photo arrive au centre de l'écran
  useEffect(() => {
    const centre = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("lit", e.isIntersecting)),
      { rootMargin: "-32% 0px -32% 0px" }
    );
    album.current?.querySelectorAll("figure").forEach((figure) => centre.observe(figure));
    return () => centre.disconnect();
  }, []);

  const picture = (slot: string, src: StaticImageData, { alt, title, note }: Caption) => (
    <Reveal as="figure" key={slot} className={slot}>
      <div className="mat">
        <Image className="ph" src={src} alt={alt} sizes={slot === "g6" ? "100vw" : "(max-width: 820px) 100vw, 66vw"} />
      </div>
      {title && (
        <figcaption>
          <span className="m">{title}</span>
          {note && <span className="soft">{note}</span>}
        </figcaption>
      )}
    </Reveal>
  );

  return (
    <section ref={album} className="album" aria-label={t.faces.life}>
      {picture("g1", engine, t.album.engine)}
      {picture("g2", under, t.album.under)}
      <div className="award">
        <Reveal as="h2" className="title">
          {t.album.award}
        </Reveal>
        {picture("g3", duo, t.album.duo)}
        {picture("g4", prize, t.album.prize)}
      </div>
      {picture("g5", football, t.album.football)}
      {picture("g6", mountain, t.album.mountain)}
      {picture("g7", hiking, t.album.hiking)}
      {picture("g8", photo, t.album.photo)}
    </section>
  );
};

export default Album;
