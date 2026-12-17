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

Garde-fous dans le code (lib/isolation.ts) :
0. Identifiant du projet : hors production, seule l'adresse https://<TEST_SUPABASE_REF>.supabase.co est acceptée ;
   celle de la production (PRODUCTION_SUPABASE_REF) est refusée explicitement. Tant que TEST_SUPABASE_REF est vide,
   aucune base n'est utilisée. Les deux identifiants (non secrets) sont à renseigner dans lib/isolation.ts.
0b. E-mails : hors production, un seul destinataire possible, hello.noirgildstudio@gmail.com ; sujet préfixé [TEST].
0c. Webhook : hors production, seul un secret de simulation (whsec_preview_… ou whsec_local_…) est accepté ;
    un secret Stripe réel hérité de la production est refusé (réponse 400).
0d. Liens : hors production, jamais de repli vers l'adresse de production (VERCEL_PROJECT_PRODUCTION_URL,
    NEXT_PUBLIC_SITE_URL ignorés) ; liens de connexion et retours Stripe construits sur l'adresse de la prévisualisation.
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
| ADMIN_EMAILS | hello.noirgildstudio@gmail.com | non |

Valeur aléatoire (sur le PC, dans le dossier du projet) :
  node -e "console.log('whsec_preview_' + require('crypto').randomBytes(24).toString('hex'))"
Le préfixe whsec_preview_ est obligatoire (garde-fou 0c).

Pendant les tests, utiliser hello.noirgildstudio@gmail.com comme e-mail client (les autres adresses sont ignorées).
Le compte Resend doit être celui de hello.noirgildstudio@gmail.com (sans domaine vérifié, Resend n'envoie qu'à
l'adresse du compte).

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

Secret Protection Bypass : uniquement dans .env.local et dans l'en-tête HTTP envoyé par le script.
Jamais dans une adresse, dans GitHub, dans un message ou une capture. Le script refuse une adresse qui le contient
et ne l'affiche jamais. Ne pas cocher l'option qui l'expose comme variable système aux déploiements.

## Doublons
- Commande : un paiement = une ligne (stripe_session_id unique en base).
- E-mails : un seul appel « réserve » l'envoi (confirmation_sent_at). Si un e-mail échoue, la réservation est
  annulée et le webhook répond 500 : le renvoi suivant réessaie. Les clés d'idempotence Resend
  (order-confirmed-<commande>, admin-new-order-<commande>) empêchent un 2e envoi d'un e-mail déjà parti (24 h).

## Webhook simulé ≠ véritable webhook Stripe
Le script prouve : signature, traitement unique, envois concurrents, renvois, refus d'une fausse signature.
Il ne prouve PAS : la livraison réelle par Stripe (réseau, délais, renvois automatiques de Stripe, secret réel
de l'endpoint, liste des événements abonnés). Cela sera validé plus tard sur le véritable endpoint (domaine final,
Vercel Pro), avec accord, au moment du passage en réel.

Option non retenue : un 2e endpoint Stripe vers la prévisualisation (?x-vercel-protection-bypass=…) recevrait
tous les événements du compte de test et placerait le secret dans Stripe ; à ne faire qu'avec accord.

## Après les tests
1. Révoquer le secret Protection Bypass for Automation.
2. Supprimer les variables limitées à la branche securite-dependances (avec accord).
3. Webhook sophisticated-triumph : vérifier « Livraisons d'événements » (rien en attente), puis réactiver si souhaité.

## Mise à jour du 18/12/2026 : tests locaux possibles, prévisualisation en attente
Le moteur natif bloqué par Windows est remplacé en local par la version WebAssembly officielle de Next.js
(@next/swc-wasm-nodejs 16.5.3, même version que Next). Commandes : npm.cmd run dev:windows / npm.cmd run build:windows.
Vercel continue d'utiliser npm run build (moteur natif, Linux), inchangé.
Les tests se font donc en local (gratuit, sans Vercel) ; cette procédure de prévisualisation reste une solution
de repli, à n'utiliser qu'après vérification de la conformité Hobby.
