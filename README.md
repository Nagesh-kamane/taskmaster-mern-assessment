# TaskMaster

TaskMaster is a small MERN task manager built as an internship assessment project. The React client lets you create tasks and view the task list; the Express API provides task CRUD endpoints backed by MongoDB.

## Features

- Create tasks with a title and optional description.
- View saved tasks and their completion status.
- REST API endpoints for listing, creating, updating, completing, and deleting tasks.
- MongoDB persistence through Mongoose.

## Technology

- MongoDB and Mongoose
- Express and Node.js
- React, TypeScript, and Vite
- Axios
- Jest for backend route tests and Vitest for client tests

## Requirements

- Node.js 20.19 or newer and npm
- A running MongoDB instance, local or hosted

## Setup

From the repository root, install the backend and client dependencies:

```sh
npm install --prefix server
npm install --prefix client/taskmaster
```

Create a root `.env` file from the example and set `MONGODB_URI` to your MongoDB connection string:

```powershell
Copy-Item .env.example .env
```

On macOS or Linux, use `cp .env.example .env`.

## Run locally

Start the API from the repository root:

```sh
node server/index.js
```

In another terminal, start the Vite client:

```sh
npm run dev --prefix client/taskmaster
```

The API listens on `http://localhost:5000`; the client requests tasks from `http://localhost:5000/api/tasks`.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/tasks` | List tasks, newest first |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Update task fields |
| `PATCH` | `/api/tasks/:id` | Update completion status |
| `DELETE` | `/api/tasks/:id` | Delete a task |

## Tests

Run the backend route tests and client component tests from the repository root:

```sh
npm test --prefix server
npm test --prefix client/taskmaster
```

## Screenshots

Add screenshots of the running task list and task creation form here before submitting the assessment.

## Code0 usage activities

1. **Scaffolding:** Use Code0 to create the Express server and Vite React client structure.
2. **Backend implementation:** Ask Code0 to add a Mongoose task model and CRUD routes, then inspect the generated validation and error responses.
3. **Frontend components:** Use Code0 to build the task form, task list, and API service, then connect them in the application entry point.
4. **Test generation:** Ask Code0 to write route and component tests; run them and use any failures to refine the assertions and implementation.
5. **Documentation:** Use Code0 to draft setup instructions and API documentation, then verify every command and endpoint against the project.
