# Task Management System API

A RESTful Task Management API built using **Node.js, Express.js, MongoDB, and Mongoose**. This application allows users to create, retrieve, update, delete, search, filter, and manage tasks efficiently.

## Features

- Create new tasks
- Retrieve all tasks
- Retrieve individual tasks using ID
- Update existing tasks
- Delete tasks
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date and due date
- Pagination support
- Task statistics and summary
- Retrieve overdue tasks
- Input validation and centralized error handling
- MongoDB database integration

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| Postman | API testing |
| dotenv | Environment configuration |
| Git & GitHub | Version control |

## Project Structure

```text
task-management-system/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   ├── asyncHandler.js
│   └── errorMiddleware.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── postman/
│   └── Task-Management-API.postman_collection.json
│
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |
| GET | `/api/tasks/overdue` | Get overdue tasks |

## Task Fields

Each task contains the following fields:

- **title:** Task name (required)
- **description:** Task description
- **status:** Pending, In Progress, or Completed
- **priority:** Low, Medium, or High
- **dueDate:** Task deadline
- **createdAt:** Automatically generated creation timestamp
- **updatedAt:** Automatically generated update timestamp

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

### 2. Navigate to the Project Folder

```bash
cd task-management-system
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following configuration:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/task_management_db
NODE_ENV=development
```

Make sure MongoDB is running before starting the application.

### 5. Start the Server

For development:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

The server will run at:

`http://localhost:5000`

## API Testing

The project includes a Postman collection.

1. Open Postman.
2. Import `postman/Task-Management-API.postman_collection.json`.
3. Start the Node.js server.
4. Execute the API requests.
5. Verify the responses and HTTP status codes.

## Sample Request

**POST** `/api/tasks`

```json
{
  "title": "Complete Project",
  "description": "Finish the Task Management API",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-20"
}
```

## Future Enhancements

- User authentication and authorization
- Frontend user interface
- User.
