# Code0 Usage Log

## 1. Project structure and server setup
- **Asked Code0:** to suggest a MERN folder structure and write a basic Express server with a MongoDB connection
- **Code0 gave:** a folder structure and a working server.js
- **What I decided or checked:** I kept only the main folders (config, models, routes, controllers, middleware) and skipped extras like utils and hooks. When I first ran the server I got a "bad auth" error, so I checked my Atlas credentials
- **Result:** the server runs on port 5000 and connects to MongoDB Atlas

## 2. Database model and bug fix
- **Asked Code0:** to create a Mongoose schema for an internship application
- **Code0 gave:** the schema, but it was missing a closing `);`
- **What I checked:** I ran the file, got "SyntaxError: missing ) after argument list" and traced it to the unclosed Schema call
- **Result:** after adding the missing `);` the model works

## 3. CRUD APIs
- **Asked Code0:** to create a controller and routes to create, read, update and delete applications
- **Code0 gave:** a controller, routes and the route setup in server.js
- **What I checked:** I tested all four operations from PowerShell, and confirmed that a request without a role is rejected
- **Result:** all four APIs work with MongoDB

## 4. React frontend
- **Asked Code0:** to build a form and list in React, connected to my backend APIs
- **Code0 gave:** an API file, a form component, a list component and styling
- **What I checked:** I reviewed the code with help and found that App.jsx and ApplicationList.jsx were both fetching the same data, so the duplicate was removed. Then I tested the app in the browser
- **Result:** I can add an application, change its status and delete it, and the data stays after a refresh