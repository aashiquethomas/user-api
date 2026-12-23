# Machine Test 1: User Management API

## Run
1. Start MongoDB (or put your Atlas connection string in `.env`)
2. `npm install`
3. `npm run dev`

## Routes (base: http://localhost:5000)
| Method | URL | Token | Body |
|---|---|---|---|
| POST | /api/users | No | name, email, password |
| POST | /api/auth/login | No | email, password |
| GET | /api/users | Yes | |
| GET | /api/users/:id | Yes | |
| PUT | /api/users/:id | Yes, own account | any of name, email, password |
| DELETE | /api/users/:id | Yes, own account | |

In Postman, choose Body > raw > JSON. For the token, choose Authorization > Bearer Token
and paste `data.token` from the login response.

Sample body:

    { "name": "Anu", "email": "anu@test.com", "password": "secret123" }

## Order to write it in the exam
1. server.js, config/db.js, app.js
2. models/User.js
3. utils, middleware/error.js
4. Register and login
5. CRUD, then middleware/auth.js
6. Validation
