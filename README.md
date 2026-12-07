# Student Management System

A beginner-friendly backend project for a **B.Tech CSE 2nd-year student**. It is a REST API built with **Express.js**, **MongoDB**, and **Mongoose**.

## Features

- Create, read, update, and delete student records
- MongoDB storage through Mongoose
- Input validation
- Duplicate email and roll-number handling
- Simple, beginner-friendly project structure

## Requirements

- Node.js 18 or newer
- MongoDB locally or a MongoDB Atlas connection string

## Run locally

```bash
git clone https://github.com/ujjawaljaiswal903-coder/student-management-system.git
cd student-management-system
npm install
cp .env.example .env
npm run dev
```

The API will run at `http://localhost:3000`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | List all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Example request

```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Asha Kumar","email":"asha@example.com","rollNumber":"CSE2026-001","course":"B.Tech CSE","year":2}'
```

## Project structure

```text
src/
├── models/Student.js
├── routes/students.js
└── server.js
```

## License

MIT
