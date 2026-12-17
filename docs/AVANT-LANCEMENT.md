# Conditions obligatoires avant le lancement commercial — Noirgild Studio

Aucune vente réelle tant que TOUS les points ci-dessous ne sont pas cochés.
Ce document liste ce qui manque ; il ne remplace pas l'avis d'un professionnel (comptable, juriste, CCI/URSSAF).

## 1. Informations juridiques (BLOQUANT)

À renseigner dans `config/site.ts` uniquement avec des informations réelles, une fois l'entreprise créée.
Tant qu'elles manquent : le pied de page et les e-mails affichent seulement « © 2026 Noirgild Studio. All rights reserved. »

| Information manquante | Champ / page | Où elle apparaît aujourd'hui |
|---|---|---|
| Nom de l'entreprise immatriculée (raison sociale ou nom de l'entrepreneur) | `legalName` | Pied de page et e-mails (masqué), Terms « Who we are » et « Liability » (encore visible) |
| Adresse du siège / de domiciliation | `legalAddress` | Pied de page (masqué), Terms « Who we are » (encore visible) |
| Numéro d'immatriculation (SIRET / RCS ou RNE) | `legalId` (nouveau, vide) | Nulle part pour l'instant |
| Forme juridique (micro-entreprise, SASU, EURL…) | à ajouter | Nulle part |
| Régime de TVA (numéro de TVA, ou mention de franchise si elle s'applique) | à ajouter | Nulle part (factures Stripe) |
| Responsable de la publication du site | à ajouter | Nulle part |
| Hébergeur (nom, adresse, téléphone : Vercel Inc.) | à ajouter | Nulle part |
| Droit applicable et tribunal compétent | Terms | Absent des Terms |
| Responsable du traitement des données, base légale, transferts hors UE (Stripe, Supabase, Vercel, Resend), droit de réclamation auprès de la CNIL | Privacy policy | Absent de la Privacy policy |
| Domaine officiel | `domain` (vide) | Non relié |

Pages concernées :
- `/terms` : affiche encore « [Your company name] » et « [Your company address] » (sections « Who we are » et « Liability »). Nouvelle formulation à valider avant toute modification (texte contractuel).
- `/privacy` : modèle à compléter (identité du responsable, base légale, transferts, CNIL).
- `/refund-policy` : aucun champ provisoire ; points de fond déjà en attente de validation.
- Page « Mentions légales / Legal notice » : n'existe pas encore (obligatoire pour un site professionnel édité en France).
- Factures / reçus Stripe : nom, adresse et mentions fiscales à configurer dans Stripe au passage en réel.

Faire relire Terms, Privacy, Refund policy et Mentions légales par un professionnel.

## 2. Technique et paiements (BLOQUANT)

1. Vercel Pro (le forfait Hobby est réservé à un usage non commercial).
2. Migration `supabase/migrations/2026-12-09-fulfillment.sql` sur la base de production (avec accord), puis publication de preview-offres (avec accord).
3. Nouvelles clés Supabase (`sb_publishable_` / `sb_secret_`) en production avant leur retrait début 2027.
4. Stripe activé en réel (seulement à ce moment) : clés `sk_live_`, webhook sur le domaine final, `STRIPE_WEBHOOK_SECRET`.
5. Webhook de test « sophisticated-triumph » réparé ou remplacé ; erreurs résolues.
6. Domaine `noirgildstudio.com` relié ; domaine vérifié dans Resend ; `EMAIL_FROM` défini.
7. Commande test complète réussie (Essential, Signature, Elite, carte refusée, navigateur fermé, événement répété).
8. Double authentification activée (GitHub, Vercel, Supabase, Stripe, Resend, Gmail).
9. Mise à jour de sécurité des dépendances (branche securite-dependances : Next 16, sharp 0.35.6…) testée puis publiée (avec accord). La production actuelle (Next 14.2.35) n'a plus de correctifs.
11. Validation du véritable webhook Stripe (endpoint réel, secret réel, livraisons réussies) — le webhook simulé ne la remplace pas.
10. Après les tests en prévisualisation : secret « Protection Bypass for Automation » révoqué, variables de la branche de test supprimées.

## 3. Contenu

1. Fuseau horaire des jours ouvrés confirmé (`businessDays.timeZone`) et liste des jours fériés.
2. Formulation des Terms et de la Refund policy validée.
3. Portfolio : uniquement des réalisations réelles ou clairement présentées comme concepts.
