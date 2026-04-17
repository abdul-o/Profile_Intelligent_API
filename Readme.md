# 🧠 Profile Classification API (Stage 1 – Backend)

A Node.js backend service that integrates multiple external APIs to classify a name, stores the processed data in a database, and exposes endpoints to manage profiles.

---

## 🚀 Features

* Multi-API integration (Gender, Age, Nationality)
* Data processing and classification logic
* Persistent storage using MongoDB
* Idempotent profile creation (no duplicates)
* Filtering support on query parameters
* RESTful API design
* Proper error handling and validation

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* Axios
* UUID (v7)
* CORS

---

## 📡 Base URL

```id="baseurl"
https://your-deployment-url/api
```

---

## 📌 Endpoints

### 1. Create Profile

```id="create"
POST /profiles
```

Request:

```json
{
  "name": "ella"
}
```

---

### 2. Get Single Profile

```id="single"
GET /profiles/:id
```

---

### 3. Get All Profiles

```id="all"
GET /profiles
```

Optional Query Parameters:

* gender
* country_id
* age_group

Example:

```id="filter"
GET /profiles?gender=male&country_id=NG
```

---

### 4. Delete Profile

```id="delete"
DELETE /profiles/:id
```

---

## 🧮 Processing Logic

* **Age Group**

  * 0–12 → child
  * 13–19 → teenager
  * 20–59 → adult
  * 60+ → senior

* **Nationality**

  * Highest probability country is selected

---

## ⚠️ Error Handling

* 400 → Missing name
* 422 → Invalid type
* 404 → Profile not found
* 502 → External API failure
* 500 → Server error

All errors follow:

```json
{
  "status": "error",
  "message": "..."
}
```

---

## 🗄️ Database

* MongoDB Atlas
* Collection: `profiles`

---

## 🌐 CORS

```id="cors"
Access-Control-Allow-Origin: *
```

---

## 🧪 Testing

You can test endpoints using:

* Postman
* Thunder Client
* Curl

---

## 🚀 Deployment

Deployed on:

* Railway / Vercel / etc.

---

## 📄 License

This project is for assessment purposes.
