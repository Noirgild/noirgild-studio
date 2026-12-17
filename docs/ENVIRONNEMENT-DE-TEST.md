# Environnement de test isolé (gratuit) — Noirgild

Objectif : tester des commandes fictives sans jamais toucher aux données, clés ou e-mails de production.

| Élément | Production (inchangée) | Test local (nouveau) |
|---|---|---|
| Base de données | Supabase « noirgild-studio » | Supabase « noirgild-test » (2e projet gratuit) |
| Stripe | Environnement de test actuel + webhook sophisticated-triumph | Même environnement de test ; paiements étiquetés site_env=local ; webhook désactivé pendant les tests |
| Webhook | https://noirgild-studio.vercel.app/api/stripe/webhook | rejoué en local par scripts/replay-stripe-event.js |
| E-mails | Resend, clé actuelle | Resend, clé séparée « noirgild-local » |
| Site | Vercel | Votre ordinateur, http://localhost:3000 |
| Clés | Vercel uniquement | Fichier .env.local sur votre ordinateur (jamais sur GitHub) |

## Étape 1 — Supabase : projet « noirgild-test »
1. supabase.com/dashboard > organisation « Noirgild Studio » > New project.
2. Nom : noirgild-test · Plan : Free · Région : East US (North Virginia) · Générer un mot de passe (bloc-notes).
3. SQL Editor > New snippet > coller TOUT le fichier supabase/schema.sql > Run (« Success. No rows returned »).
   Il crée : tables, index, fonction touch_updated_at, déclencheur, RLS (activée, aucun accès public),
   espace de stockage privé « deliverables », droits du serveur, colonne confirmation_sent_at.
4. Authentication > URL Configuration > Site URL : http://localhost:3000 (Save).
5. Project Settings > API Keys > onglet « Publishable and secret API keys » (nouvelles clés) :
   - clé publishable (sb_publishable_...) -> NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
   - clé secret « default » (sb_secret_..., bouton Reveal/Copy) -> SUPABASE_SECRET_KEY
   - adresse du projet (https://....supabase.co) -> NEXT_PUBLIC_SUPABASE_URL
   N'utilisez pas les anciennes clés anon/service_role pour le test. Ne désactivez rien dans le projet de production.
   Garde-fou : si une clé secrète est mise par erreur dans une variable NEXT_PUBLIC_, le site refuse de démarrer.
Aucune donnée ni aucun utilisateur de production n'est copié.

## Étape 2 — Stripe : environnement de test existant (bac à sable indisponible)
Les bacs à sable Stripe exigent un compte activé en production : on ne l'active PAS.
On réutilise l'environnement de test actuel, avec 3 protections :

1. Étiquette d'origine (code) : chaque paiement porte metadata.site_env = "local" (ordinateur),
   "preview" ou "production" (Vercel). Chaque copie du site ignore les paiements des autres
   (réponse 200 au webhook, donc aucun renvoi). Actif dès que ce code est publié.
2. Le site EN LIGNE tourne encore l'ancien code (sans étiquette). Pendant les tests locaux,
   désactiver temporairement le webhook « sophisticated-triumph » (sans le supprimer) :
   Workbench > Webhooks > sophisticated-triumph > menu ⋯ > Désactiver.
   - Avant : onglet « Livraisons d'événements » : vérifier qu'aucune livraison n'est « En attente ».
   - Pendant : les événements créés ne sont envoyés à aucune adresse.
   - Après : ⋯ > Activer. Les événements créés pendant la désactivation ne sont pas renvoyés
     automatiquement (Stripe annule les nouvelles tentatives d'un événement si la destination est
     désactivée au moment du renvoi). Ne JAMAIS cliquer « Renvoyer » sur un événement de test local.
   - Si une livraison était « En attente » au moment de la désactivation et que le webhook est
     réactivé avant l'heure prévue du renvoi, ce renvoi aura lieu : attendre quelques heures
     (en test, 3 tentatives sur quelques heures) ou vérifier l'onglet avant de réactiver.
3. Le script scripts/replay-stripe-event.js ne rejoue que les paiements site_env = "local"
   et refuse les autres.

Clé : la clé secrète sk_test_ de l'environnement de test (déjà dans le bloc-notes) va dans
.env.local (STRIPE_SECRET_KEY). Le site refuse toute clé sk_live_ hors production.

## Étape 3 — Resend : clé de test séparée
API keys > Create API Key > nom « noirgild-local » > Full access > copier la clé re_ dans .env.local.
Sans domaine vérifié, Resend n'envoie qu'à l'adresse du compte : aucun e-mail ne peut partir vers un tiers.

## Étape 4 — Le site sur votre ordinateur
1. Installer Node.js LTS (nodejs.org) et Git (git-scm.com), versions officielles signées.
2. Dans un dossier : git clone https://github.com/Noirgild/noirgild-studio.git puis cd noirgild-studio
   puis git checkout securite-dependances puis npm.cmd ci
3. Copier .env.local.example en .env.local et remplir avec les clés des étapes 1 à 3.
4. Windows avec Contrôle intelligent des applications : npm.cmd run dev:windows puis ouvrir http://localhost:3000
   (moteur WebAssembly de Next.js, aucun module natif bloqué ; ne rien désactiver dans Windows).
   Les aperçus en filigrane (sharp, module natif) affichent « Preview unavailable on this computer » en local :
   c'est attendu, le reste du site fonctionne.
   Avant le premier lancement : renseigner PRODUCTION_SUPABASE_REF et TEST_SUPABASE_REF dans lib/isolation.ts.

## Étape 5 — Tests (dans cet ordre)
1. Essential 149 $ : commande avec la carte 4242 4242 4242 4242, 12/34, 123, 10001.
2. Signature 450 $, puis Elite 687 $.
3. Paiement refusé : carte 4000 0000 0000 0002 > Stripe affiche « carte refusée », aucune commande créée.
4. Navigateur fermé après paiement : payer puis fermer l'onglet avant le retour sur le site, puis
   lancer node scripts/replay-stripe-event.js > la commande apparaît, un seul e-mail.
5. Événement répété : node scripts/replay-stripe-event.js à nouveau > toujours une seule commande, un seul e-mail.
6. Signature invalide : incluse dans le script (réponse 400 attendue).
Vérifier après chaque test : Supabase noirgild-test > Table editor > orders ; boîte Gmail ; Stripe (environnement de test) > Transactions > métadonnée site_env = local.

## Avant la mise en production (avec accord)
- Exécuter supabase/migrations/2026-12-09-fulfillment.sql sur la base de production AVANT de publier le nouveau code.
- Puis seulement publier la branche preview-offres.
