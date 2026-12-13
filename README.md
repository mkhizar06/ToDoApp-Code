# ToDo App

A simple web application for creating and managing personal todo notes. The app renders todos with EJS, stores them in MongoDB, and provides a browser interface for adding, searching, editing, and deleting notes.

## Features

- Create a todo with a title and optional description.
- Search todos by title or description as you type.
- Edit and delete existing todos.
- Store todo records in MongoDB, including their creation date.

## Tech Stack

- Node.js and Express
- EJS templates
- MongoDB with Mongoose
- dotenv for environment configuration

## Run Locally

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create a `.env` file in the project directory and set your MongoDB connection string:

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/todo-app
   ```

   Replace the example URI with a connection string for your MongoDB instance.

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Open [https://todo-app-flame-five-40.vercel.app](https://todo-app-flame-five-40.vercel.app).
