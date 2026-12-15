# Tests locaux (Stripe mode test) et passage futur à Vercel Pro

## 1. Tester les paiements en local avec Stripe CLI (mode test, gratuit)

Prérequis sur l'ordinateur : Node.js, Git, le dépôt cloné, un fichier `.env.local` avec les clés **de test**
(`sk_test_...`, Supabase, Resend). Ne jamais mettre ce fichier sur GitHub.

1. Installer Stripe CLI (Windows : `winget install Stripe.StripeCLI`, ou le .zip officiel sur docs.stripe.com).
2. `stripe login` (ouvre le navigateur, compte Stripe en mode test).
3. Lancer le site : `npm install` puis `npm run dev` (http://localhost:3000).
4. Dans un 2e terminal :
   `stripe listen --events checkout.session.completed,checkout.session.async_payment_succeeded --forward-to localhost:3000/api/stripe/webhook`
5. Copier le secret affiché (`whsec_...`) dans `.env.local` sous `STRIPE_WEBHOOK_SECRET=`, puis relancer `npm run dev`.
6. Passer une commande sur http://localhost:3000 avec la carte `4242 4242 4242 4242`.
   Le terminal Stripe doit afficher `[200 POST] ... checkout.session.completed`.

Ce secret `whsec_` de Stripe CLI est **différent** de celui de l'endpoint du tableau de bord Stripe : ne pas le coller dans Vercel.

## 2. Vérifier le webhook en ligne (production Vercel)

- L'adresse `https://noirgild-studio.vercel.app/api/stripe/webhook` est un domaine de production : la protection
  standard de Vercel ne la bloque pas. Pas besoin de « Protection Bypass for Automation » pour elle.
- Le bypass n'est utile que si l'on veut envoyer des webhooks vers une **prévisualisation** (URL de branche, protégée).
  Il se règle dans Vercel > Settings > Deployment Protection > Protection Bypass for Automation, puis on ajoute
  `?x-vercel-protection-bypass=<secret>` à l'URL de l'endpoint de test dans Stripe. Disponible sur tous les forfaits.
- `STRIPE_WEBHOOK_SECRET` dans Vercel doit être le « Signing secret » de **cet** endpoint (Stripe > Webhooks >
  la destination > Signing secret), pour l'environnement **Production**, suivi d'un **Redeploy**.

## 3. Passage à Vercel Pro (à faire juste avant le lancement commercial, pas avant)

Pourquoi : les conditions Vercel réservent le forfait Hobby à un usage personnel ou non commercial.
Dès que le site encaisse de vrais paiements, il faut Pro.

Check-list le jour J :
1. Vercel > Settings > Billing > passer l'équipe en Pro (environ 20 $/mois par membre, prix à vérifier le jour même).
2. Vérifier que le projet `noirgild-studio` est bien dans l'équipe Pro.
3. Relier le domaine `noirgildstudio.com` (Settings > Domains) et configurer le DNS chez Namecheap.
4. Stripe en mode réel : nouvelles clés `sk_live_`, nouvel endpoint webhook sur le domaine final,
   nouveau `STRIPE_WEBHOOK_SECRET`, puis Redeploy.
5. Resend : vérifier le domaine, définir `EMAIL_FROM`.
6. Pages légales : voir docs/AVANT-LANCEMENT.md (informations juridiques obligatoires, bloquant).
7. Commande test réelle de faible montant puis remboursement (avec accord).

Ce qui ne nécessite PAS Pro : le domaine personnalisé, HTTPS, les prévisualisations, le bypass pour automatisation,
les variables d'environnement, les tests en mode test.
