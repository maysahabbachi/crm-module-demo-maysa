# Arbitrages Rédhibitoires & Choix d'Architecture — Module CRM

Ce document détaille les choix techniques, les compromis et les règles métiers retenus pour répondre aux zones grises du test technique.

---

## 1. Modélisation des Données : Table Unique (Single Table Inheritance)
**Décision :** J’ai choisi de modéliser les deux types de clients (`COMPANY` et `INDIVIDUAL`) au sein d'une seule et même table `Client`, pilotée par un enum `ClientType`.
* **Justification :** Séparer les structures en deux tables distinctes aurait imposé des jointures complexes (`LEFT JOIN`) ou des requêtes `UNION` lourdes lors du listing des opportunités, dégradant les performances à grande échelle.
* **Couche de Contrôle :** Bien que les champs spécifiques soient optionnels au niveau de la base de données (`String?`), la cohérence est assurée de manière stricte à la frontière de l'API via NestJS et les décorateurs conditionnels (`@ValidateIf`). Si le type est `COMPANY`, le `companyName` et le `siret` deviennent obligatoires.

---

## 2. Définition des Opportunités « À Problème » (Stagnantes ou En Retard)
**Décision :** Plutôt que de surcharger la base de données ou de mettre en place un script de fond (Cron Job), les indicateurs de santé sont calculés dynamiquement à la volée par le service applicatif du Backend lors de la récupération des données :
* **En Retard (Overdue) :** Concerne toute opportunité dont le statut n'est ni gagné (`WON`) ni perdu (`LOST`), et dont la date prévue de signature (`expectedClose`) est strictement inférieure à la date du jour.
* **Stagnante (Stale) :** Concerne toute opportunité active dont la date de dernière modification (`lastActivityAt`) n'a pas bougé depuis plus de **30 jours**.

---

## 3. Stratégie du Récapitulatif Chiffré (Pipeline Metrics)
**Décision :** L'endpoint d'agrégation (`/opportunities/stats/pipeline`) extrait et calcule trois indicateurs clés indispensables pour le pilotage commercial :
1. **Valeur Totale du Pipeline Actif :** La somme financière cumulée de toutes les affaires en cours (étapes `PROSPECTING` à `NEGOTIATION`), excluant les dossiers déjà clôturés.
2. **Répartition Étape par Étape :** Une cartographie du volume financier et du nombre de contrats par phase pour identifier instantanément les goulets d'étranglement du tunnel de vente.
3. **Taux de Succès Global (Win Rate) :** Calculé selon la formule `WON / (WON + LOST)` afin de donner à l'équipe interne son efficacité réelle de closing.