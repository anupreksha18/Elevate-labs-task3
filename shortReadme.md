# Book REST API with Node.js and Express

A simple RESTful API to manage a list of books using Node.js and Express.  
No database required — books are stored in-memory.

---

## Features

- Get all books (GET `/books`)  
- Add a new book (POST `/books`)  
- Update an existing book by ID (PUT `/books/:id`)  
- Delete a book by ID (DELETE `/books/:id`)

---

## Project Structure

book-api/
├── Controllers/
│ └── bookController.js
├── data/
│ └── bookData.js
├── routes/
│ └── books.js
├── index.js
├── package.json
└── shortREADME.md


---

## Installation

1. Clone the repo or download the code.

2. Navigate to project directory:

```bash
cd book-api

npm install

npm start

The server runs on http://localhost:3000.

Use Postman or any API client to test endpoints.

| Method | Endpoint     | Description       | Body Example (JSON)                          |
| ------ | ------------ | ----------------- | -------------------------------------------- |
| GET    | `/books`     | Get all books     | N/A                                          |
| POST   | `/books`     | Add a new book    | `{ "title": "Clean Code", "author": "RCM" }` |
| PUT    | `/books/:id` | Update book by ID | `{ "title": "Updated Title" }`               |
| DELETE | `/books/:id` | Delete book by ID | N/A                                          |


Notes

Books data is stored in-memory.
Any changes will be lost when the server restarts.

Make sure to include Content-Type: application/json header in POST and PUT requests.

Dependencies


Express - Fast, unopinionated web framework for Node.js

License

This project is open source and available under the MIT License.




