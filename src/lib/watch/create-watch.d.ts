export type Watch = {
  /** Retourne le boîtier : 0 = mouvement, 1 = photo gravée. */
  flip(to: 0 | 1): void;
  /** Écarte les pièces du mouvement, de 0 (monté) à 1 (éclaté). */
  explode(amount: number): void;
  /** Position du pointeur, de -1 à 1 sur chaque axe. */
  point(x: number, y: number): void;
  resize(): void;
  /** Lance l'animation et renvoie la fonction d'arrêt. */
  run(): () => void;
};

export function createWatch(
  canvas: HTMLCanvasElement,
  options: { photo: string; still?: boolean }
): Watch;
