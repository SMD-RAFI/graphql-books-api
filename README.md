# 📖 GraphQL Books API

A GraphQL API for managing a book catalog, built with Apollo Server v4, Node.js, and MongoDB. Supports full CRUD operations using GraphQL Queries and Mutations.

## 🚀 Features

- Query all books or fetch a single book by ID
- Add, update, and delete books via Mutations
- MongoDB integration using Mongoose
- Schema-first GraphQL design with Apollo Server v4
- ES Modules (import/export syntax)

## 🛠 Tech Stack

- **Runtime:** Node.js
- **GraphQL Server:** Apollo Server v4
- **Database:** MongoDB with Mongoose
- **Environment:** dotenv

## 📁 Project Structure

```
graphql-books-api/
├── server.js          # Apollo Server entry point, typeDefs and resolvers
├── mongoose.js        # MongoDB connection and Book schema
├── .env.example       # Sample environment variables
├── .gitignore
└── package.json
```

## ⚙️ Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/SMD-RAFI/graphql-books-api.git

# Navigate into the project
cd graphql-books-api

# Install dependencies
npm install

# Create your environment file
cp .env.example .env
```

### Environment Variables

Create a `.env` file in the root directory:

```
MONGO_URI=your_mongodb_connection_string
```

### Run the Server

```bash
npm start
```

Server runs on `http://localhost:3000`

Apollo Sandbox opens automatically at the same URL for testing queries.

## 📌 GraphQL Operations

### Queries

```graphql
# Get all books
query {
  Books {
    id
    title
    author
    inStock
    price
  }
}

# Get a single book by ID
query {
  BookbyID(id: "your_book_id") {
    id
    title
    author
    inStock
    price
  }
}
```

### Mutations

```graphql
# Add a new book
mutation {
  addBook(title: "The Pragmatic Programmer", author: "Andy Hunt", inStock: true, price: 499.99) {
    id
    title
  }
}

# Update a book
mutation {
  updateBook(id: "your_book_id", price: 399.99, inStock: false) {
    id
    title
    price
    inStock
  }
}

# Delete a book
mutation {
  deleteBook(id: "your_book_id") {
    message
    book {
      id
      title
    }
  }
}
```

## 👤 Author

**S Mohammed Rafi**  
GitHub: [SMD-RAFI](https://github.com/SMD-RAFI)