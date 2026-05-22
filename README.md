# Lab 1 Questions

## 1. What is the difference between frontend and backend responsibilities?

The frontend (also referred to as the client) contains the application UI where the user inputs data (or data is created due to user interactions in the application); the client sends HTTP requests to the backend. The backend (also referred to as server) processes the request using various API endpoints and returns a response to the frontend that the user interacts with. The backend logic is obscured from the user (as well as bad actors) as a best practice.

## 2. Describe the request–response lifecycle.

The client sends an HTTP request along with relevant data to the server. The server processes this request and in turn retrieves or changes the data from the database as requested by the client. The server processes the requested data and sends an HTTP response to the client.

## 3. Why is modular file organization important?

Modularized code keeps functionality separated into distinct files. This makes a respository shared by several developers easier to maintain. Modular functions can also be more easily reused, making the code more scalable as functionality is repeated or reused throughout the application. (It also leads to better tests and therefore reliability.)