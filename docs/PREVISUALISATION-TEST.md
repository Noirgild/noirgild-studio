# Tests sur une prévisualisation Vercel protégée (branche securite-dependances)

Pourquoi : le Contrôle intelligent des applications (Windows) bloque le moteur natif de Next.js
(next-swc.win32-x64-msvc.node). On ne le désactive pas. Le site est donc testé sur Vercel, en prévisualisation
protégée, gratuite (forfait Hobby). Rien n'est publié en production, aucune branche n'est fusionnée.

## Isolation (ce qui garantit l'absence de mélange)

| | Production (inchangée) | Prévisualisation securite-dependances |
|---|---|---|
| Accès | public | protégé par Vercel Authentication (toi seul, connecté à Vercel) |
| Base Supabase | noirgild-studio, anciennes clés anon/service_role | noirgild-test, nouvelles clés sb_publishable_/sb_secret_ |
| Stripe | environnement de test, webhook sophisticated-triumph (désactivé) | même environnement de test, AUCUN webhook Stripe ; webhook simulé par script |
| E-mails | clé Resend actuelle | clé Resend noirgild-local |
| Liens (retour paiement, connexion, e-mails) | adresse de production | adresse de la prévisualisation (calculée depuis la requête) |
| Variables | Production | Preview, limitées à la branche securite-dependances |

Garde-fous dans le code :
1. Hors production, les anciennes clés Supabase (celles de la production) sont IGNORÉES : une prévisualisation
   qui hériterait des variables de production ne peut pas joindre la base de production.
2. Hors production, seule une clé sb_secret_ est acceptée.
3. Chaque paiement porte site_env (local / preview / production). Une copie de test ne traite QUE ses propres
   paiements ; les paiements de la production (avec ou sans étiquette) sont ignorés.
4. Clé sk_live_ refusée hors production.
5. /api/test-env affiche (sans aucun secret) les services utilisés par la copie ; 404 en production.
6. Le script de rejeu refuse l'adresse de production et les paiements d'une autre copie.

## Variables à ajouter (Vercel > Settings > Environment Variables > Add)
Environnement : décocher Production et Development, cocher Preview, choisir la branche securite-dependances.
Ne modifier ni supprimer aucune variable existante.

| Nom | Valeur | Sensitive |
|---|---|---|
| NEXT_PUBLIC_SUPABASE_URL | https://<ref noirgild-test>.supabase.co | non |
| NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY | sb_publishable_… (noirgild-test) | non |
| SUPABASE_SECRET_KEY | sb_secret_… (noirgild-test) | oui |
| STRIPE_SECRET_KEY | sk_test_… (environnement de test) | oui |
| STRIPE_WEBHOOK_SECRET | valeur aléatoire propre aux tests (voir ci-dessous) | oui |
| RESEND_API_KEY | re_… (noirgild-local) | oui |
| ADMIN_EMAILS | adresse du compte Resend | non |

Valeur aléatoire (sur le PC, dans le dossier du projet) :
  node -e "console.log('whsec_preview_' + require('crypto').randomBytes(24).toString('hex'))"

Les variables branche remplacent celles de même nom ; les autres sont héritées du Preview général
(les anciennes clés Supabase héritées sont ignorées par le code). Après tout changement : Redeploy de la branche.

## Webhook sans Stripe CLI et sans endpoint Stripe
Vercel > Settings > Deployment Protection > Protection Bypass for Automation : générer un secret (gratuit).
Sur le PC, .env.local (jamais sur GitHub) :
  STRIPE_SECRET_KEY=sk_test_…
  STRIPE_WEBHOOK_SECRET=<même valeur que dans Vercel>
  TARGET_URL=https://<adresse-de-branche>.vercel.app
  VERCEL_AUTOMATION_BYPASS_SECRET=<secret généré>
Puis : node scripts/replay-stripe-event.js
Attendu : A. 200 ×3, B. 200, C. 400 ; une seule commande dans noirgild-test, un seul e-mail.

Option non retenue : un 2e endpoint Stripe vers la prévisualisation (?x-vercel-protection-bypass=…) recevrait
tous les événements du compte de test et placerait le secret dans Stripe ; à ne faire qu'avec accord.

## Après les tests
1. Révoquer le secret Protection Bypass for Automation.
2. Supprimer les variables limitées à la branche securite-dependances (avec accord).
3. Webhook sophisticated-triumph : vérifier « Livraisons d'événements » (rien en attente), puis réactiver si souhaité.
