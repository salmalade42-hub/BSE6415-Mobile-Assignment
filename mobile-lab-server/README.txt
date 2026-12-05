mobile-lab-server  -  STARTER for Practical Activity Guide #6 (BSE 6415): full CRUD with MongoDB Atlas
=====================================================================================================
This is the finished project of Guide #5 (connect to Atlas + CREATE). Everybody starts Guide #6 from here.

1. Extract this folder, open it in VS Code.
2. npm install
3. Open .env and paste YOUR connection string after MONGODB_URI=   (the line 5 string from your Guide #5 Notepad,
   ending in .mongodb.net/notesdb). Lost it? Guide #6 Activity 1 shows how to get a new password.
4. node server.js   ->  "Connected to MongoDB" then "Server is running on http://localhost:3000"

POST already saves to MongoDB. GET, PUT and DELETE still use the old array in models/notes.js; Guide #6 moves them to MongoDB.
Never share your .env file (it holds your database password).
