# Learning Express.js

My beginner notes and practice code for [Express.js](https://expressjs.com/), a web framework for Node.js.

## Topics

### Core topics

- [ ] 1. Creating an Express app
- [ ] 2. Routing
- [ ] 3. HTTP methods
- [ ] 4. Middleware
- [ ] 5. Templating (EJS)
- [ ] 6. Serving static files
- [ ] 7. Handling form data
- [ ] 8. Connecting a database (MongoDB with Mongoose)
- [ ] 9. Cookies
- [ ] 10. Session management
- [ ] 11. Authentication
- [ ] 12. Building RESTful APIs
- [ ] 13. Project structure
- [ ] 14. Error handling

### Extra topics

- [ ] 15. Environment variables
- [ ] 16. Nodemon
- [ ] 17. Input validation
- [ ] 18. CORS
- [ ] 19. Security
- [ ] 20. File uploads
- [ ] 21. Deployment

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (npm comes with it)
- MongoDB (local or MongoDB Atlas), needed from topic 8

Check your versions:

```bash
node -v
npm -v
```

## Install dependencies

### If you cloned this repository

```bash
git clone <your-repository-url>
cd <your-repository-folder>
npm install
```

`npm install` installs everything listed in `package.json`.

### If you are starting from scratch

```bash
mkdir myapp
cd myapp
npm init -y
npm install express ejs mongoose cookie-parser express-session bcrypt dotenv cors helmet express-rate-limit multer
npm install -D nodemon
```

| Package | Used for |
| --- | --- |
| `express` | Web server and routing |
| `ejs` | Templates |
| `mongoose` | MongoDB |
| `cookie-parser` | Reading cookies |
| `express-session` | Sessions |
| `bcrypt` | Password hashing |
| `dotenv` | Environment variables |
| `cors` | Cross-origin requests |
| `helmet` | Security headers |
| `express-rate-limit` | Limiting repeated requests |
| `multer` | File uploads |
| `nodemon` | Auto-restart during development |

## Run the Express app

### 1. Create `app.js`

Skip this step if the repository already has it.

```js
require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```

### 2. Create a `.env` file

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/mydb
SESSION_SECRET=replace-with-a-long-random-text
```

### 3. Add scripts to `package.json`

```json
"scripts": {
  "start": "node app.js",
  "dev": "nodemon app.js"
}
```

### 4. Start the server

```bash
npm run dev   # development, restarts when you save
npm start     # normal run
```

Open <http://localhost:3000>. Press `Ctrl + C` to stop the server.

## Suggested project structure

```text
myapp/
├── app.js
├── routes/
├── controllers/
├── models/
├── middleware/
├── views/
├── public/
├── .env
├── .gitignore
└── package.json
```

## Before pushing to GitHub

Create a `.gitignore` file so secrets and installed packages are not uploaded:

```gitignore
node_modules/
.env
uploads/
```

## Common problems

| Error | Fix |
| --- | --- |
| `Cannot find module 'express'` | Run `npm install` |
| `EADDRINUSE` | The port is busy. Stop the other server or change `PORT` |
| `req.body` is `undefined` | Add `express.json()` or `express.urlencoded()` before your routes |
| MongoDB `ECONNREFUSED` | Start MongoDB and check `MONGO_URI` |
