# Insighta Labs+ — Backend System

## Overview

Insighta Labs+ is a profile intelligence system that integrates multiple external APIs, processes user data, and exposes it through secure, role-based endpoints. The system supports CLI and Web interfaces with full authentication, authorization, and security mechanisms.

---

## System Architecture

* **Backend (Node.js + Express + MongoDB)**
* **CLI Tool (Node.js)**
* **Web Portal (Next.js)**

All interfaces communicate with the same backend via HTTP.

```
CLI → Backend API ← Web Portal
```

---

## Authentication Flow

1. User logs in (CLI or Web)
2. Backend generates:

   * Access Token (short-lived)
   * Refresh Token (long-lived)
3. Tokens are handled differently:

   * CLI → stored in `~/.insighta/credentials.json`
   * Web → stored as HTTP-only cookies
4. On expiry:

   * CLI → auto refresh using refresh token
   * Web → handled via cookies + CSRF protection

---

## Token Handling

* Access Token: 3 minutes expiry
* Refresh Token: 5 minutes expiry
* Refresh tokens are:

  * Stored in database
  * Rotated on every refresh
  * Single-use only

---

## Role-Based Access Control

Two roles:

* **admin**
* **analyst**

Authorization is enforced via middleware:

* Admin → full access
* Analyst → restricted access

---

## API Versioning

Requests must include:

```
X-API-Version: 1
```

---

## Pagination

* Default limit: 10
* Supports page & limit query parameters

---

## Natural Language Search

Example:

```
/api/profiles/search?q=young males in nigeria
```

Backend parses:

* Age group
* Gender
* Country

---

## CLI Usage

Install globally:

```
npm link
```

Commands:

```
insighta login --username adisa
insighta profiles
insighta search "young males"
```

Features:

* Token storage
* Auto token refresh
* Secure API access

---

## Security Features

* JWT Authentication
* HTTP-only Cookies
* CSRF Protection
* Rate Limiting
* Request Logging

---

## Endpoints

### Auth

* POST `/auth/login`
* POST `/auth/refresh`

### Profiles

* POST `/api/profiles`
* GET `/api/profiles`
* GET `/api/profiles/:id`
* DELETE `/api/profiles/:id`
* GET `/api/profiles/search`
* GET `/api/profiles/export`

---

## Deployment

Backend: (your deployed URL)
Web: (your deployed URL)

---

## Author

Adisa Kadijat
