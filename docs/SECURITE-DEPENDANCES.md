# Sécurisation des dépendances — 17/12/2026

Branche : `securite-dependances` (créée depuis `preview-offres`). Production (`main`) inchangée.

## Avant (npm audit sur preview-offres) : 13 vulnérabilités

| Paquet | Gravité | Direct ? | Utilisé en production ? | Cause / correction |
|---|---|---|---|---|
| next 14.2.35 | critique | oui | oui (tout le site) | 14.2.35 est la dernière 14.x : aucun correctif 14.x. Failles corrigées en 15.5.31 ou 16.x (RCE serveur Windows, RCE optimiseur d'images, SSRF, empoisonnement de cache, DoS Server Actions…) |
| cross-spawn 7.0.6 | critique | non | non (outil appelé par glob, pas par le site) | resend → @react-email/render → js-beautify → glob → foreground-child. Disparaît avec resend 4.8.0 |
| sharp 0.33.5 | élevée | oui | oui (aperçus en filigrane) | libvips / libheif / librsvg vulnérables. Corrigé en 0.35.6 (et plus de script d'installation) |
| postcss 8.4.49 | élevée | oui (dev) | non (compilation du CSS du projet uniquement) | Corrigé en 8.5.35 ; Next 16 embarque une version corrigée |
| ws 8.22.1 | élevée | non | non (Realtime Supabase, inutilisé) | Corrigé via supabase-js 2.120.1 |
| @supabase/auth-js, supabase-js 2.47.10 | faible | oui | oui | Corrigé en 2.120.1 (même version majeure) |
| resend 4.0.1, @react-email/render, js-beautify, glob, minimatch, editorconfig | modérée | resend oui | resend oui (envoi), le reste non | resend 4.8.0 (même version majeure) remplace js-beautify par prettier |

## Versions retenues (vérifiées le 17/12/2026 sur le registre npm)

| Paquet | Avant | Après | Pourquoi |
|---|---|---|---|
| next | 14.2.35 | 16.5.3 | version stable « latest », corrige toutes les failles listées. 15.5.31 (branche de maintenance) aurait demandé les mêmes adaptations de code pour moins de durée de support |
| react / react-dom | 18.3.1 | 19.3.1 | requis par Next 16 |
| @types/react / react-dom | 18.x | 19.3.4 / 19.3.0 | assortis à React 19 |
| sharp | 0.33.5 | 0.35.6 | failles libvips ; plus de script d'installation (fin de l'avertissement allowScripts) |
| @supabase/supabase-js | 2.47.10 | 2.120.1 | faille auth-js ; prise en charge native des clés sb_publishable_/sb_secret_ |
| @supabase/ssr | 0.5.2 | 0.12.7 | compatible avec supabase-js 2.120 (exige ≥ 2.114) |
| resend | 4.0.1 | 4.8.0 | même version majeure ; supprime glob/minimatch/cross-spawn vulnérables |
| postcss (dev) | 8.4.49 | 8.5.35 | failles source maps |

Non modifiés : stripe 17.4.0 (aucune alerte ; ne pas changer la configuration Stripe), tailwindcss, typescript, polices.
Toutes les versions sont épinglées (exactes) dans package.json et package-lock.json.

Résultat : `npm audit` → 0 vulnérabilité. Aucun paquet n'exécute de script d'installation.

## Adaptations du code (Next 16)
- cookies(), headers(), params et searchParams sont désormais asynchrones (await).
- `siteUrl()` et `supabaseServer()` deviennent asynchrones (tous les appelants étaient déjà asynchrones).
- `middleware.ts` renommé `proxy.ts` (fonction `proxy`, exécution Node.js) — mêmes redirections vers /login.
- `next.config.mjs` : `serverExternalPackages: ["sharp"]` (ancien réglage expérimental supprimé).
- Script `lint` retiré (`next lint` n'existe plus en Next 16 ; aucun ESLint n'était installé).
- `engines.node` : ≥ 20.9.0 (Next 16 et sharp 0.35).
- `AGENTS.md` : fichier généré automatiquement par Next 16 (`next dev`).

## Tests réalisés (environnement de Claude)
- `npm run build` : OK, TypeScript OK, aucun avertissement.
- `next dev` : démarre, pages 200.
- Pages / start / options / login / terms / privacy / refund-policy : 200 ; welcome, account, admin → redirections attendues.
- Montants : Essential 149 $, Signature 450 $, Elite 687 $ inchangés.
- Webhook : 5 tests de signature conformes.
- Filigrane sharp 0.35.6 : PNG, JPG et SVG OK ; fichier non image → message de remplacement.
- Aucun débordement horizontal de 320 à 1440 px.

Non testable ici (à faire en local) : connexion Supabase réelle, envoi Resend, paiement Stripe test, envoi de fichiers admin.

## Après validation
Fusion dans `preview-offres` uniquement avec accord ; publication en production uniquement avec accord.
Vérifier dans Vercel (Settings > Build and Deployment > Node.js Version) une version ≥ 20.9 avant toute publication.
