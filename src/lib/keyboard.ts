import { Application, SPEObject, SplineEvent } from "@splinetool/runtime";

const bounce = (k: number) => {
  const n = 7.5625, d = 2.75;
  if (k < 1 / d) return n * k * k;
  if (k < 2 / d) return n * (k - 1.5 / d) ** 2 + 0.75;
  if (k < 2.5 / d) return n * (k - 2.25 / d) ** 2 + 0.9375;
  return n * (k - 2.625 / d) ** 2 + 0.984375;
};

type Options = { onPick: (name: string) => void; still: boolean };

/** Affiche le clavier 3D (scène Spline) et renvoie la fonction d'arrêt. */
export async function mountKeyboard(canvas: HTMLCanvasElement, { onPick, still }: Options) {
  const app = new Application(canvas);
  await app.load("/assets/skills-keyboard.spline");
  const keyboard = app.findObjectByName("keyboard");
  if (!keyboard) throw new Error("Objet « keyboard » introuvable dans la scène Spline");

  const objects = app.getAllObjects();
  const keycaps: SPEObject[] = objects.filter((o) => o.name === "keycap");
  objects.forEach((o) => {
    if (/^(text|frame)-|^bongo/.test(o.name)) o.visible = false;
    if (o.name === "keycap-desktop") o.visible = true;
  });

  const fit = () => {
    const width = canvas.clientWidth;
    const scale = 0.3 * Math.min(1, Math.max(0.42, width / 1150));
    Object.assign(keyboard.scale, { x: scale, y: scale, z: scale });
    Object.assign(keyboard.position, { x: 0, y: width < 700 ? -30 : -15, z: 0 });
  };
  fit();
  const sized = new ResizeObserver(fit);
  sized.observe(canvas);
  keyboard.rotation.y = Math.PI / 12;
  keyboard.visible = true;

  let last = "";
  const pick = (e: SplineEvent) => {
    const name = e.target.name.replace(/\s/g, " ").trim();
    if (name === last) return;
    last = name;
    onPick(name);
  };
  (["mouseHover", "mouseDown", "keyDown"] as const).forEach((event) => app.addEventListener(event, pick));

  // Les touches tombent en place, une à une
  let raf = 0;
  if (!still) {
    keycaps.forEach((k) => { k.visible = false; });
    const start = performance.now();
    const fall = (now: number) => {
      let running = false;
      keycaps.forEach((keycap, i) => {
        const t = (now - start - i * 55) / 620;
        if (t < 1) running = true;
        if (t < 0) return;
        keycap.visible = true;
        keycap.position.y = 50 + 170 * (1 - bounce(Math.min(1, t)));
      });
      if (running) raf = requestAnimationFrame(fall);
    };
    raf = requestAnimationFrame(fall);
  }

  return () => {
    cancelAnimationFrame(raf);
    sized.disconnect();
    app.dispose();
  };
}
