# Portfolio — Victor Feneis

## URLs
- Production : https://portfolio-two-eta-ft7cgfp6w1.vercel.app
- Local dev : http://localhost:3000
- GitHub : https://github.com/bfkcd792vs-del/Portfolio

## Stack
- Next.js 14 App Router, TypeScript, Tailwind CSS, shadcn/ui, three.js (montre 3D), Spline (clavier 3D)
- Déploiement : Vercel (auto-deploy sur push GitHub)

## Fichiers clés
- `src/data/config.ts` — infos personnelles (email, LinkedIn, nom)
- `src/data/constants.ts` — outils (SKILLS, clés = noms des touches dans la scène Spline)
- `src/data/projects.ts` — projets (textes courts FR/EN, image)
- `src/locales/index.ts` — toutes les autres traductions FR/EN
- `src/contexts/language.tsx` — contexte de langue (défaut : FR)
- `src/components/site/` — la page : `site.tsx` (montre, défilement, retournement), en-tête, sections, curseur
- `src/lib/watch/create-watch.js` — montre squelette 3D (three.js), d'après la Reverso Tribute Chronograph ; jamais de logo ni de nom de marque
- `src/lib/scroll.ts` — défilement amorti (Lenis), à utiliser pour aller à une section
- `src/lib/keyboard.ts` — clavier 3D (Spline)
- `src/app/site.css` — styles du site
- `public/assets/photos/` — photos des passions, `gravure.jpg` = photo gravée au dos de la montre
- `public/assets/CV_Victor_Feneis_FR.pdf` — CV français
- `public/assets/CV_Victor_Feneis_EN.pdf` — CV anglais

## Design
- Référence : une maison comme Cartier, jamais brut. Nacre, encre brune, bordeaux, filets or pâle (variables dans `site.css`) ; pas de blanc ni de noir purs. Titres Marcellus, texte Hanken Grotesk léger. Épuré, mais compréhensible par quelqu'un qui ne connaît ni Victor ni le métier : phrases simples, pas de jargon, un titre visible à chaque section.
- Ordre : présentation, expériences, formation, projets, outils, contact.
- Mouvements lents et amortis, liés au défilement ou au geste.
- Deux faces : Métier (recto) et Passions (verso, `#passions`), la montre se retourne entre les deux.
- Ne rien écrire sur la disponibilité ou le freelance. Rien de trop personnel.

## Commandes utiles
```bash
npm run dev       # lancer en local
git add -A && git commit -m "..." && git push   # push → Vercel redéploie auto
```
