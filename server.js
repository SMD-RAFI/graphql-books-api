import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { connectToDB, Book } from "./mongoose.js";
import { Query } from "mongoose";
connectToDB();
const server = new ApolloServer({
  typeDefs: `
    type Book{
    id:ID!
    title:String!
    author:String!
    inStock:Boolean!
    price:Float!
    }

    type Query{
    Books: [Book!]!
    BookbyID(id:ID!):Book
    }
    type DeleteBookResponse{
    message:String!
    book:Book!
    }
    type Mutation{
    addBook(title:String!,author:String!,inStock:Boolean!,price:Float!):Book!
    updateBook(id:ID!,title:String,author:String,inStock:Boolean,price:Float):Book!
    deleteBook(id:ID!):DeleteBookResponse!
    }
    `,
  resolvers: {
    Query: {
      Books: async () => {
        return await Book.find({});
      },
      BookbyID: async (_, { id }) => {
        return await Book.findById(id);
      },
    },
    Mutation: {
      addBook: async (_, args) => {
        let newBook = new Book(args);
        await newBook.save();
        return newBook;
      },
      updateBook: async (_, args) => {
        // Step 1: find the book by id
        const book = await Book.findById(args.id);

        // Step 2: if book not found, throw error
        if (!book) throw new Error(`Book with ID: ${args.id} not found`);

        // Step 3: update only the fields that were passed
        if (args.title !== undefined) book.title = args.title;
        if (args.author !== undefined) book.author = args.author;
        if (args.price !== undefined) book.price = args.price;
        if (args.inStock !== undefined) book.inStock = args.inStock;

        // Step 4: save the updated book
        await book.save();

        // Step 5: return the updated book
        return book;
      },
      deleteBook: async (_, args) => {
        // Step 1: find and delete the book
        const book = await Book.findByIdAndDelete(args.id);

        // Step 2: if book not found, throw error
        if (!book) throw new Error(`Book with ID: ${args.id} not found`);

        // Step 3: return message and deleted book
        return {
          message: `Book with ID: ${args.id} deleted successfully`,
          book: book,
        };
      },
    },
  },
});

const standAloneServer = async () => {
  try {
    // await connectToDB();
    let { url } = await startStandaloneServer(server, {
      listen: { port: 3000 },
    });
    console.log(`Server Running on URL: ${url}`);
  } catch (error) {
    console.log("Internal Server Error");
    console.log("Error: ", error.message);
  }
};

standAloneServer();
