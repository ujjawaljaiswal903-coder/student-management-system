# Student Management System

A beginner-friendly backend project for a **B.Tech CSE 2nd-year student**. It is a REST API built with **Express.js**, **MongoDB**, and **Mongoose**. Practice routing, CRUD operations, request validation, and error handling.

## Features

- Create, read, update, and delete student records (CRUD)
- MongoDB data storage through Mongoose
- Required-field and basic email/year validation
- Duplicate email and roll-number handling
- Beginner-friendly API examples

## Requirements

- Node.js 18 or newer
- MongoDB running locally, or a MongoDB Atlas connection string

## Run locally

1. Clone the repository and enter its folder:

   ```bash
   git clone https://github.com/ujjawaljaiswal903-coder/student-management-system.git
   cd student-management-system
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`. Update `MONGODB_URI` if your MongoDB connection string differs.

4. Start the server:

   ```bash
   npm run dev
   ```

   The API starts at `http://localhost:3000`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/students` | List all students |
| `GET` | `/api/students/:id` | Get a student by MongoDB ID |
| `POST` | `/api/students` | Add a student |
| `PUT` | `/api/students/:id` | Update a student |
| `DELETE` | `/api/students/:id` | Delete a student |

### Add a student

Send a `POST` request to `http://localhost:3000/api/students` with `Content-Type: application/json`:

```json
{
  "name": "Asha Kumar",
  "email": "asha@example.com",
  "rollNumber": "CSE2026-001",
  "course": "B.Tech CSE",
  "year": 2
}
```

You can try the endpoints using Postman, Insomnia, or `curl`. For example:

```bash
curl http://localhost:3000/api/students
```

## Suggested learning path

1. Run the API and explore the routes.
2. Use Postman to create a few student records.
3. Try invalid inputs and observe validation responses.
4. Add search by name or roll number.
5. Build a frontend with HTML/CSS/JavaScript or React.

## Project structure

```text
src/
├── models/Student.js   # Student schema and validation
├── routes/students.js  # CRUD API routes
└── server.js           # App setup, database connection, error handling
```

## License

MIT
