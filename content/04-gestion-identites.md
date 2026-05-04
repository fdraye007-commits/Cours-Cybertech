# 👤 **Chapitre 4 — Gestion des Identités et des Accès (IAM)**

La gestion des identités (IAM - *Identity and Access Management*) est le pilier de la sécurité informatique. Si vous ne savez pas **qui** est sur votre réseau et **ce qu'il a le droit de faire**, vous ne pouvez pas protéger vos données.

---

## **4.1 Les trois piliers : Identification, Authentification, Autorisation**

C'est la base absolue. On confond souvent les trois, mais ils sont très différents :

1.  **Identification** : "Je prétends être quelqu'un." (Exemple : taper son nom d'utilisateur ou login).
2.  **Authentification** : "Je prouve que je suis bien cette personne." (Exemple : taper son mot de passe, scanner son empreinte).
3.  **Autorisation** : "Maintenant que je sais qui tu es, voici ce que tu as le droit de faire." (Exemple : lire un fichier, mais pas le supprimer).

> 💡 **Analogie du concert** : 
> - Présenter son nom à l'entrée = **Identification**.
> - Montrer son billet = **Authentification**.
> - Le bracelet "VIP" qui donne accès aux coulisses = **Autorisation**.

---

## **4.2 Le Cycle de Vie de l'Identité**

Une identité numérique n'est pas statique. Elle suit un cycle strict :

*   **Arrivée (Joiner)** : Création du compte et attribution des droits de base le premier jour.
*   **Changement (Mover)** : Mise à jour des accès lors d'un changement de poste (on gagne de nouveaux droits, mais on doit **supprimer les anciens** !).
*   **Départ (Leaver)** : Suppression ou désactivation immédiate des accès le jour du départ. Un compte "fantôme" est une porte ouverte pour les hackers.

---

## **4.3 Le Principe du Moindre Privilège**

C'est la règle d'or de la sécurité : **Un utilisateur ne doit avoir que les accès strictement nécessaires à son travail, et rien de plus.**

*   ❌ Mauvaise pratique : Donner les droits "Admin" à tout le monde pour être tranquille.
*   ✅ Bonne pratique : Donner des droits de "Lecture seule" par défaut, et n'ouvrir l'écriture qu'en cas de besoin réel.

---

## **4.4 Le MFA : Votre meilleure défense**

Le **MFA** (*Multi-Factor Authentication*) consiste à demander au moins deux types de preuves différentes pour s'authentifier :

1.  **Ce que je sais** : Un mot de passe ou un code PIN.
2.  **Ce que j'ai** : Un téléphone, une clé USB de sécurité, une carte à puce.
3.  **Ce que je suis** : Empreinte digitale, reconnaissance faciale.

> ⚠️ **Sans MFA, un mot de passe volé suffit à pirater un compte. Avec le MFA, le pirate a aussi besoin de votre téléphone physique.**

---

## **4.5 Les Comptes à Privilèges (PAM)**

Certains comptes sont plus dangereux que d'autres (Admin réseau, Admin base de données). On appelle cela le **PAM** (*Privileged Access Management*).

*   Ne jamais utiliser son compte "Admin" pour naviguer sur le web ou lire ses mails.
*   Utiliser des comptes séparés : un pour les tâches quotidiennes, un pour l'administration.
*   Tracer toutes les actions faites avec ces comptes.

---

## **4.6 En résumé pour toi**

1.  **Vérifie toujours les accès** : Quand un collègue change de service, demande si ses anciens accès ont été coupés.
2.  **Utilise le MFA partout** : Professionnel ET personnel.
3.  **Applique le moindre privilège** : Si tu crées un script Python qui lit des données, utilise un compte qui n'a que le droit de lecture.

---

👉 **[Retour à la table des matières](#home)**
