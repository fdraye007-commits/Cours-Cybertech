# 📚 **Parcours cybersécurité ESSENTIEL**

---

## **Chapitre 1 — Comprendre les risques (le strict minimum)**

### 1.1 Les bases

* Confidentialité = protéger les données
* Intégrité = éviter qu’elles soient modifiées
* Disponibilité = accès quand on en a besoin

### 1.2 Les attaques que tu dois connaître

* Phishing (emails frauduleux)
* Ransomware (blocage des données)
* SQL Injection (⚠️ le plus important pour toi)

👉 **[Lire le chapitre complet : Comprendre les risques](#01-risques)**

---

## **Chapitre 2 — Sécurité des données (TA priorité n°1)**

### 2.1 Types de données

* Données sensibles (emails, noms, IBAN…)
* Données internes vs publiques

### 2.2 Bonnes pratiques simples

* Ne jamais exporter des données sensibles sans raison
* Anonymiser quand possible
* Ne pas stocker de données en clair inutilement

### 2.3 Accès aux données

* Donner accès seulement si nécessaire
* Éviter les comptes partagés
* Comprendre les rôles utilisateurs

👉 **[Lire le chapitre complet : Sécurité des données](#02-securite-donnees)**

---

## **Chapitre 3 — Sécurité SQL (le cœur de ton job)**

### 3.1 Le danger principal : SQL Injection

* Comprendre le principe (entrée utilisateur → requête modifiée)

### 3.2 Bonnes pratiques simples

* Toujours utiliser des requêtes paramétrées
* Ne jamais concaténer du texte utilisateur dans une requête
* Limiter les droits (lecture seule quand possible)

### 3.3 Sur Microsoft SQL Server

* Comprendre les rôles (read / write)
* Ne pas travailler avec un compte admin
* Utiliser les permissions correctement

👉 **[Lire le chapitre complet : Sécurité SQL](#03-securite-sql)**

---

## **Chapitre 4 — Gestion des Identités (IAM)**

### 4.1 Les bases
* Identification (qui tu es) vs Authentification (preuve)
* Autorisation (ce que tu as le droit de faire)

### 4.2 Bonnes pratiques
* Le principe du moindre privilège
* Activer le MFA partout
* Gérer le cycle de vie (arrivées / départs)

👉 **[Lire le chapitre complet : Gestion des Identités](#04-gestion-identites)**

---

## **Chapitre 5 — Hygiène informatique (très sous-estimé)**

### 5.1 Comportements à adopter

* Mots de passe forts + gestionnaire
* Ne pas cliquer sur n’importe quel lien
* Verrouiller son poste

### 5.2 En entreprise

* Attention aux fichiers Excel / CSV
* Attention aux partages (Drive, mail)
* Toujours vérifier les sources

---

## **Chapitre 6 — RGPD (juste ce qu’il faut)**

### 6.1 Ce que tu dois retenir du RGPD

* Collecter uniquement ce dont tu as besoin
* Protéger les données personnelles
* Ne pas garder les données trop longtemps

### 6.2 Dans ton quotidien

* Masquer les infos sensibles dans les dashboards
* Éviter les exports inutiles
* Faire attention aux accès

---

## **Chapitre 7 — Mini bonus utile avec Python**

### 7.1 Ce qu’il faut savoir faire

* Nettoyer des données (supprimer infos sensibles)
* Détecter des anomalies simples
* Lire des logs

---

# 🎯 **En résumé (très concret)**

Si tu ne dois retenir que ça :

1. ⚠️ Évite les SQL injections
2. 🔐 Protège les données sensibles
3. 👤 Gère l'accès (IAM & Moindre privilège)
4. 🧠 Adopte de bons réflexes (MFA, phishing, mots de passe)
5. 📜 Respecte le RGPD

---

Si tu veux, je peux maintenant te faire :
👉 un **plan sur 2 semaines ultra simple**
👉 ou des **exercices concrets en SQL pour comprendre les risques** (très efficace pour apprendre vite)
