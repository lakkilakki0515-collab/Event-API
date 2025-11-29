# 🎉 Event API -- Backend Service

A lightweight and scalable **Event Management API** built with
**Node.js** and **Express.js**.\
This API allows you to create, manage, update, and delete events, handle
registrations, and provide event listings.

------------------------------------------------------------------------

## 🚀 Features

-   Create and manage events\
-   Update and delete event details\
-   Get a single event or the full list of events\
-   User registration for events (if implemented)\
-   Validation & error handling\
-   Modular routes and controllers\
-   Easy to extend for real-time updates or admin dashboards

------------------------------------------------------------------------

## 📁 Project Structure

    EVENT_API/
    │
    ├── node_modules/
    │
    ├── src/
    │   ├── controllers/
    │   │   ├── eventController.js
    │   │   ├── ticketController.js
    │   │   └── userController.js
    │   │
    │   ├── database/
    │   │   └── memory.js
    │   │
    │   ├── middleware/
    │   │   ├── 404handler.js
    │   │   ├── auth.js
    │   │   ├── errorHandler.js
    │   │   ├── logger.js
    │   │   └── role.js
    │   │
    │   ├── routes/
    │   │   ├── eventRoutes.js
    │   │   ├── ticketRoutes.js
    │   │   └── userRoutes.js
    │   │
    │   ├── app.js
    │   └── server.js
    │
    ├── .env
    ├── .gitignore
    ├── package.json
    └── package-lock.json

------------------------------------------------------------------------

## 🛠️ Installation & Setup

### 1️⃣ Clone the repository

``` bash
git clone <your-repository-url>
cd EVENT_API
```

### 2️⃣ Install dependencies

``` bash
npm install
```

### 3️⃣ Run in development mode

``` bash
npm run dev
```

### 4️⃣ Run in production mode

``` bash
npm start
```

------------------------------------------------------------------------

## ⚙️ Environment Variables

Create a `.env` file in the project root and add:

``` env
PORT=5000
MONGO_URI=your_database_connection
JWT_SECRET=your_secret_key   # only if authentication is used
```

------------------------------------------------------------------------

## 📡 API Endpoints -- Overview

### 📅 Event Endpoints

  Method   Endpoint        Description
  -------- --------------- ----------------------
  GET      `/events`       Get all events
  GET      `/events/:id`   Get event by ID
  POST     `/events`       Create new event
  PUT      `/events/:id`   Update event details
  DELETE   `/events/:id`   Delete an event

------------------------------------------------------------------------

### 👥 Registration Endpoints

  Method   Endpoint                  Description
  -------- ------------------------- ----------------------------
  POST     `/events/:id/register`    Register user for an event
  GET      `/events/:id/attendees`   List event attendees

------------------------------------------------------------------------

## 🧱 Example Event Model

``` js
{
  title: String,
  description: String,
  date: Date,
  location: String,
  organizer: String,
  createdAt: Date
}
```

------------------------------------------------------------------------

## 🧪 Scripts

  Command         Description
  --------------- --------------------------
  `npm run dev`   Runs server with nodemon
  `npm start`     Runs server with Node.js
