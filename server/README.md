Server README (Express.js/Node.js)

This directory contains the Express.js backend for the TODO application. It exposes a RESTful API and connects to a MongoDB database.

Technologies Used

Node.js & Express.js

MongoDB (with Mongoose for ORM)

CORS

Setup & Run

Install Dependencies:

cd server
npm install

Environment Variables:
Create a file named .env in this directory. It must contain your MongoDB connection string:

PORT=5000
MONGODB_URI=<YOUR_MONGODB_CONNECTION_STRING_HERE>

Start the Server:

npm run dev

The server should start on port 5000 (or the port defined in .env).

API Endpoints

The API supports all CRUD operations on the /api/todos endpoint:

Method

Endpoint

Description

GET

/api/todos

Get all TODO items

POST

/api/todos

Create a new TODO item

PUT

/api/todos/:id

Update a TODO (title/description)

PATCH

/api/todos/:id/done

Toggle the done status

DELETE

/api/todos/:id

Delete a TODO
