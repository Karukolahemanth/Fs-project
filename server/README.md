# Registration server

This is a small Express server used by the React registration form. It stores student records in a JSON file under `server/data/students.json`.

Quick start:

1. From the `server` folder, install dependencies:

```powershell
cd server
npm install
```

2. Start the server:

```powershell
npm start
```

The server will run at http://localhost:5000 and exposes:

- GET /api/students  — returns array of registered students
- POST /api/students — accepts JSON body { firstName, lastName, email, phone, course }
