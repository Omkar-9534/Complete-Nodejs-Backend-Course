# Lecture 6: What Is Backend and Client-Server Architecture?

## 1. What Is a Server (Backend)?

A **server** is a computer or software program that provides data, resources, or services to clients over a network.

A backend application runs on the server side and handles the application's logic and data processing.

### Responsibilities of a Backend
- Receives requests from clients.
- Processes requests according to the application's logic.
- Communicates with databases or other services when required.
- Sends appropriate responses to clients.

**Example:** A Node.js application that receives a request for user details, retrieves the data from a database, and returns it to the client.

## 2. What Is a Client (Frontend)?

A **client** is a computer or software application that requests data or services from a server.

In web development, the client is commonly a web browser or a frontend application built with technologies such as HTML, CSS, and React.

### Responsibilities of a Client
- Sends requests to the server.
- Receives responses from the server.
- Displays information to the user.
- Allows users to interact with the application.

**Example:** A React application that requests user details from a Node.js backend and displays them on the screen.

## 3. What Is Client-Server Architecture?

**Client-server architecture** is a software architecture in which a client requests data or services from a server, and the server processes the request and returns a response.

### How Does It Work?

1. The user performs an action in the frontend.
2. The client sends a request to the backend.
3. The backend processes the request.
4. The backend communicates with a database or another service if necessary.
5. The backend sends a response to the client.
6. The client displays the result to the user.

### Example: Displaying User Details

- **Client:** A React application running in a browser.
- **Server:** A Node.js backend application.
- **Request:** The client requests user details.
- **Processing:** The backend retrieves the requested information.
- **Response:** The backend sends the user details to the client.
- **Result:** React displays the user details on the screen.

## 4. Client-Server Architecture Diagram

```text
       USER
         |
         v
+-------------------+
| Client / Frontend |
|   React / Browser |
+-------------------+
         |
         | HTTP Request
         v
+-------------------+
| Backend / Server  |
|      Node.js      |
+-------------------+
         |
         | Database Query
         v
+-------------------+
|      Database     |
|      MongoDB      |
+-------------------+
         |
         | Query Result
         v
+-------------------+
| Backend / Server  |
+-------------------+
         |
         | HTTP Response
         v
+-------------------+
| Client / Frontend |
+-------------------+
         |
         v
  Display to User
```

*Note: MongoDB is just an example database. A Node.js backend can use other databases, such as MySQL or PostgreSQL.*

## 5. Simple Real-World Example

Consider a login page:

1. The user enters their email and password in the frontend.
2. The frontend sends a login request to the backend.
3. The backend validates the input and checks the user's credentials.
4. The backend sends a success or failure response.
5. The frontend displays the appropriate message.

The backend must perform authentication checks securely. The frontend alone cannot be trusted to verify credentials.

## 6. Summary

- **Client:** Requests data or services from a server.
- **Server:** Receives requests, processes them, and returns responses.
- **Frontend:** The user-facing part of an application.
- **Backend:** The server-side logic that handles requests, business rules, and data operations.
- **Client-server architecture:** A model in which clients and servers communicate through requests and responses.

### Key Takeaway

**The client sends a request, the backend processes it, and the server returns a response to the client.**
