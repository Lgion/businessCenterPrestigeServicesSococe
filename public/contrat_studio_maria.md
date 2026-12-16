# Mission : Rédiger le contrat de prestation prêt à signer pour ce projet client

Tu as accès au code source réel du projet client prêt à être mis en production.
Ta mission est d'inspecter ce projet et de rédiger un contrat complet, clair, crédible et directement signable (format équivalent à 2–3 pages une fois imprimé en PDF), puis de l'enregistrer dans :
`/home/nihongo/Bureau/CLIENTS/webAgency/site/public/contrat_studio_maria.md`
(Si tu n'as pas accès en écriture à ce chemin, affiche le contenu Markdown complet prêt à être copié-collé dans ce fichier.)

---

## 1. Étape d'audit obligatoire dans le code du projet (ne rien inventer)

Avant d'écrire une seule ligne du contrat, inspecte les fichiers réels du projet (`client.json` / données, pages, API, configuration de déploiement, `.env.example`, composants actifs) pour relever :
1. **L'identité du commerce client présente dans le projet** : nom exact de l'enseigne, activité, adresse/quartier, téléphone, WhatsApp, email, réseaux sociaux éventuels.
2. **Le périmètre fonctionnel RÉELLEMENT implémenté et prêt pour la prod** :
   - Liste des pages et sections livrées.
   - Fonctionnalités interactives actives (ex. catalogue, panier, formulaire/commande WhatsApp, espace admin, analytics, paiements Wave / PayDunya / Mobile Money…).
   - **Distinction stricte** : n'inclus dans les livrables fermes que ce qui fonctionne réellement en production. Signale s'il reste des éléments en mode démo / simulation (ex. simulateur de rôle, clés marchandes en attente côté client) ou si le client doit fournir ses propres accès marchands (Wave Business / PayDunya / Cloudinary / Clerk…).
3. **L'URL de production actuelle (hébergement gratuit)** : relève l'URL de déploiement gratuite prévue ou active (GitHub Pages / Vercel / Netlify), ou utilise `[À COMPLÉTER : URL_PRODUCTION_GRATUITE]` si elle n'est pas encore figée. Ignore tout nom de domaine personnalisé fictif ou placeholder présent dans le code (comme un éventuel `.ci` de test).

---

## 2. Informations fixes du Prestataire (à reprendre exactement)

- **Nom et prénoms** : ACHI Agnissan Cyrille
- **Nom commercial** : QueenHive
- **Pièce d'identité (CNI)** : CI002570105
- **Téléphone / WhatsApp** : +225 07 04 76 31 32
- **Statut juridique** : Développeur web indépendant (personne physique, en cours d'immatriculation) — *ne pas inventer de RCCM, IDU ou NCC*.
- **Champs à laisser en placeholder si non connus** : `[À COMPLÉTER : Email professionnel du prestataire]`, `[À COMPLÉTER : Adresse / Quartier, Abidjan]`.

---

## 3. Règles impératives sur l'hébergement, le nom de domaine et les données manquantes

1. **Hébergement & Nom de domaine (point critique)** :
   - Préciser que le site est déployé et mis en ligne sur l'**URL gratuite fournie par la plateforme d'hébergement** (zéro abonnement mensuel d'hébergement facturé par QueenHive, dans les limites des offres gratuites standards des hébergeurs utilisés).
   - Préciser explicitement qu'**aucun nom de domaine personnalisé (`.ci`, `.com`, etc.) n'a été réservé ni inclus dans la prestation de base**.
   - Ajouter une **clause d'option Nom de domaine** : si le client souhaite ultérieurement un nom de domaine personnalisé, QueenHive se charge de la réservation et de la configuration technique à sa demande, moyennant **le prix réel obtenu auprès du registraire + un honoraire préférentiel de mise en place (`[À COMPLÉTER : montant ou "selon devis préférentiel convenu"]`)**. Préciser que le domaine est enregistré pour le compte du client (accès/propriété garantis) et que son renouvellement annuel reste à la charge du client.
2. **Zéro invention (règle stricte)** :
   - Tout élément absent du code (nom et prénoms du gérant signataire côté client, n° CNI/RCCM du client, prix total négocié en FCFA, montant de l'acompte / du solde, date de signature) doit être matérialisé par un placeholder très visible du type `[À COMPLÉTER : ...]`.
   - Ne mentionne aucun tarif que tu n'as pas reçu, sauf si tu reprends un champ `[À COMPLÉTER : ... FCFA]`.

---

## 4. Structure exacte à générer dans `contrat_studio_maria.md`

Rédige le document en français clair, professionnel, accessible à un gérant de commerce à Abidjan (pas de jargon juridique lourd de 15 pages), structuré ainsi :

1. **En-tête du document** :
   - Titre : `CONTRAT DE PRESTATION WEB & BON DE COMMANDE`
   - Référence : `DEV-QH-2026-001` | Date : `[À COMPLÉTER : JJ/MM/2026]` | Lieu : `Abidjan, Côte d'Ivoire`
2. **Article 1 — Identification des Parties** :
   - Le Prestataire (QueenHive / ACHI Agnissan Cyrille, CNI CI002570105, +225 07 04 76 31 32, statut personne physique en cours d'immatriculation).
   - Le Client (enseigne + coordonnées tirées du projet + `[À COMPLÉTER : Nom & Prénoms du représentant légal / gérant, N° CNI ou RCCM si applicable]`).
3. **Article 2 — Objet & Périmètre exact des livrables** :
   - Liste factuelle et précise de ce qui est livré et fonctionnel (extraite de ton audit du code).
   - Mention explicite de ce qui est **hors périmètre** (nouvelles pages/fonctionnalités demandées après validation, création/vérification des comptes marchands Wave/PayDunya par le client, photographie/saisie de nouveaux articles hors lot initial, frais éventuels de services tiers au-delà des paliers gratuits, achat du nom de domaine personnalisé).
4. **Article 3 — Hébergement, Mise en Production & Option Nom de Domaine** :
   - Livraison sur l'URL gratuite de production (à indiquer).
   - Clause complète sur l'option nom de domaine à la volonté du client (prix coûtant registraire + honoraire préférentiel + propriété et renouvellement annuel).
5. **Article 4 — Conditions Financières & Modalités de Paiement** :
   - Tableau récapitulatif en FCFA (XOF) avec `[À COMPLÉTER : Prix convenu]`, `[À COMPLÉTER : Acompte]`, `[À COMPLÉTER : Solde à la mise en production]`.
   - Moyens de paiement acceptés (Wave, Mobile Money, virement ou espèces contre reçu).
   - Clause de mise en production : le transfert définitif des accès / la bascule finale en production intervient après validation sur prévisualisation et règlement des sommes dues à la livraison.
6. **Article 5 — Validation, Garantie & Maintenance** :
   - Délai de vérification par le client (ex. 5 jours ouvrés à compter de la mise en ligne).
   - Garantie corrective gratuite de **30 jours** sur tout dysfonctionnement technique du code livré (hors modifications tierces ou évolutions fonctionnelles).
7. **Article 6 — Propriété Intellectuelle, Contenus & Droit de Référence** :
   - Les photos, textes, marques et tarifs fournis restent la propriété exclusive du Client (qui garantit disposer des droits dessus et être seul responsable des tarifs affichés).
   - Après paiement intégral, le Client dispose du plein droit d'exploitation du site livré ; QueenHive conserve le droit de citer le projet et d'afficher une capture/lien dans son portfolio professionnel (sauf opposition écrite).
8. **Article 7 — Litiges & Droit Applicable** :
   - Règlement amiable prioritaire ; droit applicable en Côte d'Ivoire / juridictions compétentes d'Abidjan.
9. **Annexe — Procès-Verbal (PV) de Recette et de Livraison** (½ page compacte intégrée à la fin) :
   - Check-list à cocher le jour J : site accessible sur l'URL convenue, test mobile OK, boutons `tel:` / WhatsApp / horaires vérifiés, intégrations de paiement/admin testées (le cas échéant), remise des accès effectuée.
10. **Bloc Signatures** :
    - Deux colonnes propres (« Pour le Prestataire — QueenHive » / « Pour le Client — Lu et approuvé, Bon pour accord ») avec Date et Signature.

## 5. Résumé final attendu dans ta réponse
Après avoir écrit le fichier, liste-moi uniquement :
1. Les placeholders `[À COMPLÉTER : ...]` qu'il me reste à remplir avant d'imprimer en PDF.
2. Les éventuels points techniques du projet que tu as remarqués comme encore en mode démo/test (ex. clé manquante, simulateur actif, email vide) avant la mise en ligne finale.