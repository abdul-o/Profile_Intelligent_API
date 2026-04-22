<!-- # 🧠 Profile Classification API (Stage 1 – Backend)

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

This project is for assessment purposes. -->


# 🧠 Profile Intelligence API (Stage 2)

A Node.js backend system that supports advanced querying, filtering, sorting, pagination, and natural language search over demographic profile data.

---

## 🚀 Features

* Advanced filtering (multiple conditions)
* Sorting (age, created_at, gender_probability)
* Pagination (page, limit)
* Natural language query parsing
* MongoDB data persistence
* Seeded dataset (2026 profiles)
* RESTful API design

---

## 📡 Base URL

```text
https://your-live-url/api
```

---

## 📌 Endpoints

### 1. Get All Profiles

```http
GET /profiles
```

Supports:

* Filters:

  * gender
  * age_group
  * country_id
  * min_age
  * max_age
  * min_gender_probability
  * min_country_probability

* Sorting:

  * sort_by → age | created_at | gender_probability
  * order → asc | desc

* Pagination:

  * page (default: 1)
  * limit (default: 10, max: 50)

---

### 2. Natural Language Search

```http
GET /profiles/search?q=<query>
```

Example:

```text
/profiles/search?q=young males from nigeria
```

---

## 🧠 Natural Language Parsing Approach

The system uses a **rule-based parser** to interpret queries. No AI or external NLP tools are used.

### Steps:

1. Convert query to lowercase
2. Match keywords using string checks
3. Map keywords to database filters
4. Build a MongoDB query object

---

## 🔑 Supported Keywords & Mapping

### Gender

| Keyword | Filter            |
| ------- | ----------------- |
| male    | gender = "male"   |
| female  | gender = "female" |

---

### Age Groups

| Keyword  | Filter                 |
| -------- | ---------------------- |
| child    | age_group = "child"    |
| teenager | age_group = "teenager" |
| adult    | age_group = "adult"    |
| senior   | age_group = "senior"   |

---

### Special Keyword

| Keyword | Mapping                    |
| ------- | -------------------------- |
| young   | min_age = 16, max_age = 24 |

---

### Age Conditions

| Phrase   | Mapping      |
| -------- | ------------ |
| above 30 | min_age = 30 |

---

### Country Mapping

| Keyword | country_id |
| ------- | ---------- |
| nigeria | NG         |
| kenya   | KE         |
| angola  | AO         |
| usa     | US         |

---

## ⚠️ Limitations

* Only predefined keywords are supported
* Does not handle complex grammar or sentence structure
* Cannot interpret ambiguous queries
* Country mapping is limited to predefined values
* Does not support multiple conditions like "between 20 and 30"
* No fuzzy matching (exact keyword match required)

---

## 🗄️ Database

* MongoDB Atlas
* Collection: profiles
* Total Records: 2026

---

## 🧪 Testing

Use Postman or any HTTP client.

---

## 🌐 CORS

```text
Access-Control-Allow-Origin: *
```

---

## 📄 License

This project is for assessment purposes.

