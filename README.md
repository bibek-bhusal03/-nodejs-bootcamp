# Node.js Bootcamp

A 3-day Node.js bootcamp covering backend development fundamentals.

## Overview

This bootcamp progressively teaches Node.js and Express.js concepts over three days, culminating in a complete REST API with authentication.

## Day 1: Node.js Basics

- Introduction to Node.js and npm
- Setting up an Express server
- Building a simple REST API with in-memory data storage
- CRUD operations (Create, Read, Update, Delete)

## Day 2: MongoDB Integration

- Connecting to MongoDB using Mongoose
- Defining Mongoose schemas and models
- Replacing in-memory storage with a database
- Validating data with Mongoose validators

## Day 3: Authentication & REST API

- Implementing JWT authentication
- Creating separate route modules
- Building middleware for protected routes
- Complete Todo API with user registration and login

## Project Structure

```
day1/          - Day 1: Basic Express server
day2/          - Day 2: MongoDB integration
day3/          - Day 3: Full API with auth
  config/      - Database configuration
  middleware/  - Authentication middleware
  models/       - Mongoose models
  routes/       - API route handlers
  server.js    - Application entry point
```

## Getting Started

Each day contains a complete, runnable project. To run any day's code:

```bash
cd day{1,2,3}
npm install
npm start
```

Ensure you have MongoDB running for days 2 and 3. Create a `.env` file based on `.env.example`.

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- dotenv

## License

MIT