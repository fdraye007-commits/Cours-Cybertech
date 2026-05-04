# 📘 **Chapitre 3 — Sécurité SQL (le plus important pour toi)**

## 🎯 Objectif

Comprendre **comment éviter les erreurs dangereuses en SQL**, surtout les fameuses SQL injections.

---

## **3.1 Le problème : SQL Injection (version simple)**

👉 Une SQL injection, c’est quand **quelqu’un manipule une requête SQL via une entrée utilisateur**.

---

### 🧠 Image mentale simple

👉 Tu construis une requête avec du texte
👉 L’utilisateur ajoute du texte
👉 Ça modifie la requête

➡️ Et ça peut tout casser

---

## 💥 Exemple concret (très simplifié)

Imaginons du pseudo-code (comme si un dev construisait une requête) :

```sql id="w59w2e"
query = "SELECT * FROM users WHERE email = '" + input + "'"
```

👉 Si l’utilisateur tape :

```
test@mail.com
```

➡️ OK 👍

---

👉 Mais s’il tape :

```
' OR 1=1 --
```

➡️ La requête devient :

```sql id="2j0t9o"
SELECT * FROM users WHERE email = '' OR 1=1 --'
```

💥 Résultat :

* `1=1` = toujours vrai
* Donc → **tous les utilisateurs sont retournés**

---

## ⚠️ Pourquoi ça te concerne ?

Même si tu fais “juste du SQL” :

* Tu peux écrire des requêtes utilisées dans des outils
* Tu peux manipuler des filtres dynamiques
* Tu peux créer des vues / scripts dangereux sans le vouloir

---

## **3.2 L’erreur classique à éviter**

👉 Construire une requête avec du texte

---

### ❌ Mauvais exemple

```sql id="z6h8y5"
DECLARE @query NVARCHAR(MAX)

SET @query = '
SELECT * FROM clients
WHERE ville = ''' + @ville + ''''

EXEC(@query)
```

💥 Danger :

* `@ville` peut être manipulé

---

## **3.3 La bonne pratique : requêtes paramétrées**

👉 Tu ne mélanges jamais SQL + input utilisateur

---

### ✅ Bon exemple

```sql id="1t2b9y"
SELECT *
FROM clients
WHERE ville = @ville
```

➡️ Ici :

* SQL = structure
* @ville = donnée séparée

👉 Le moteur SQL comprend :

> "c’est une valeur, pas du code"

---

## 🧠 Analogie simple

* ❌ Mauvais → tu donnes à l’utilisateur un stylo pour modifier la requête
* ✅ Bon → tu lui donnes juste une case à remplir

---

## **3.4 Gestion des permissions (très concret)**

Dans Microsoft SQL Server :

👉 Tu peux limiter ce que quelqu’un peut faire

---

### Exemple simple

| Rôle   | Ce qu’il peut faire |
| ------ | ------------------- |
| Reader | SELECT              |
| Writer | INSERT / UPDATE     |
| Admin  | Tout                |

---

### ❌ Mauvaise pratique

👉 Tu travailles avec un compte admin

---

### ✅ Bonne pratique

👉 Tu utilises un compte avec juste :

```sql id="nn0p3n"
SELECT
```

➡️ Même si tu fais une erreur → dégâts limités

---

## **3.5 Bonnes habitudes simples (à retenir)**

### ✔️ Toujours

* utiliser des paramètres (`@variable`)
* limiter les droits
* vérifier les inputs

### ❌ Jamais

* concaténer du texte SQL
* faire du `SELECT *` sur des données sensibles
* utiliser un compte admin pour analyser

---

## 🧠 Résumé ultra simple

👉 Le danger = **mélanger code SQL + input utilisateur**

👉 La solution =
➡️ **séparer les deux**

---

# 🧩 Mini exercice

Laquelle est dangereuse ?

### A

```sql id="8lgd3p"
SELECT *
FROM clients
WHERE ville = @ville
```

### B

```sql id="7k1f1r"
DECLARE @query NVARCHAR(MAX)

SET @query = 'SELECT * FROM clients WHERE ville = ''' + @ville + ''''

EXEC(@query)
```