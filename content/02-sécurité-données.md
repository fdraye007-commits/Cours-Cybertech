### ✅ Réponses mini exercice :

1. Confidentialité
2. Intégrité
3. Disponibilité

---

# 📘 **Chapitre 2 — Sécurité des données (ton quotidien de data analyst)**

## 🎯 Objectif

Comprendre **comment éviter de faire fuiter ou mal utiliser des données** dans ton travail.

---

## **2.1 Qu’est-ce qu’une donnée sensible ?**

👉 Une donnée sensible = une donnée qui peut poser problème si elle est exposée

### Exemples concrets :

* Nom + prénom
* Email
* Numéro de téléphone
* IBAN
* Salaire

👉 En Europe, ça rentre dans le cadre du RGPD

---

## ⚠️ Exemple très concret (erreur classique)

Tu fais un export SQL :

```sql
SELECT * FROM clients
```

➡️ Tu envoies le fichier par email à un collègue
➡️ Il y a :

* emails
* numéros de téléphone
* adresses

💥 Problème :

* trop de données
* données sensibles exposées

---

## 🧠 Bonne pratique simple

👉 Toujours se poser UNE question :

> "Est-ce que cette personne a vraiment besoin de TOUTES ces données ?"

---

## **2.2 Minimisation des données (concept clé)**

👉 Tu ne prends que ce dont tu as besoin. Rien de plus.

---

### ❌ Mauvais exemple

```sql
SELECT *
FROM clients
```

---

### ✅ Bon exemple

```sql
SELECT id, ville, age
FROM clients
```

➡️ Tu évites d’exposer :

* email
* nom
* téléphone

---

## **2.3 Anonymisation (très utile pour toi)**

👉 Rendre une donnée **non identifiable**

---

### Exemple simple

Au lieu de :

```sql
Nom = Dupont
Email = dupont@gmail.com
```

Tu transformes en :

```sql
Nom = User_001
Email = masked@email.com
```

---

### 🧠 Pourquoi c’est puissant ?

Tu peux :

* travailler sur les données
* faire des analyses
* SANS exposer des vraies infos

---

## **2.4 Gestion des accès (très concret)**

👉 Tout le monde ne doit pas voir tout

---

### Exemple dans Microsoft SQL Server

Il existe des rôles :

* lecture seule (SELECT)
* écriture (INSERT / UPDATE)
* admin

---

### ❌ Mauvaise pratique

👉 Tout le monde en admin

---

### ✅ Bonne pratique

* Toi → accès lecture
* Dev → accès écriture
* Admin → accès total

➡️ On appelle ça :
👉 **principe du moindre privilège**

---

## **2.5 Les erreurs les plus fréquentes (à éviter absolument)**

### ❌ 1. Export massif inutile

* “Je prends tout au cas où”

### ❌ 2. Partage non sécurisé

* envoyer un CSV par mail sans protection

### ❌ 3. Copier des données sensibles dans Excel local

### ❌ 4. Travailler avec un compte admin

---

## 🧠 Résumé ultra simple

👉 Ton rôle = **gardien des données**

Tu dois :

* limiter ce que tu extrais
* protéger ce que tu manipules
* contrôler qui y accède

---

# 🧩 Mini exercice (important)

Tu dois faire un dashboard sur les ventes.

Quelle requête est la plus sécurisée ?

### A

```sql
SELECT *
FROM clients
```

### B

```sql
SELECT ville, age, total_achat
FROM clients
```

👉 Dis-moi pourquoi.
