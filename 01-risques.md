# 📘 **Chapitre 1 — Comprendre les risques (fondations)**

## 🎯 Objectif

Comprendre **pourquoi la cybersécurité existe** et ce que tu dois protéger en tant que data analyst.

---

## **1.1 Les 3 piliers de la sécurité (très important)**

On appelle ça la **triade CIA** :

### 🔐 Confidentialité

👉 Empêcher que des personnes non autorisées voient les données

**Exemple :**
Tu as une table avec :

```sql
Nom | Email | Salaire
```

➡️ Un stagiaire ne doit pas voir les salaires → problème de confidentialité

---

### 🧾 Intégrité

👉 Les données ne doivent pas être modifiées sans autorisation

**Exemple :**
Un hacker change :

```
Salaire = 3000 → 9000
```

➡️ Les données deviennent fausses → problème d’intégrité

---

### ⚙️ Disponibilité

👉 Les données doivent être accessibles quand on en a besoin

**Exemple :**
La base tombe en panne pendant un reporting important
➡️ Impossible de travailler → problème de disponibilité

---

## 🧠 Résumé simple

* Confidentialité = qui voit ?
* Intégrité = est-ce fiable ?
* Disponibilité = est-ce accessible ?

---

## **1.2 Les attaques que TU dois connaître**

On ne va pas tout voir, juste le **minimum utile**.

---

### 🎣 Phishing (très courant)

👉 Faux email pour te piéger

**Exemple :**

> “Clique ici pour réinitialiser ton mot de passe”

➡️ Tu cliques → tu donnes tes accès

---

### 💣 Ransomware

👉 Un virus bloque les données et demande une rançon

**Exemple :**

* Tous les fichiers deviennent inutilisables
* Message : “Payez pour récupérer vos données”

---

### ⚠️ SQL Injection (LE plus important pour toi)

👉 On va prendre un exemple simple.

---

## 💥 Exemple concret de SQL Injection

Imaginons une requête :

```sql
SELECT * FROM users
WHERE email = 'user@mail.com'
AND password = '1234'
```

Maintenant, quelqu’un tape comme mot de passe :

```sql
' OR 1=1 --
```

👉 La requête devient :

```sql
SELECT * FROM users
WHERE email = 'user@mail.com'
AND password = '' OR 1=1 --'
```

👉 Et là :

* `1=1` = toujours vrai
* `--` = ignore la suite

➡️ Résultat : **connexion sans mot de passe**

---

## 🧠 Pourquoi c’est important pour toi ?

Même si tu n’es pas développeur :

* Tu écris du SQL
* Tu manipules des données sensibles
* Tu peux casser la sécurité sans le vouloir