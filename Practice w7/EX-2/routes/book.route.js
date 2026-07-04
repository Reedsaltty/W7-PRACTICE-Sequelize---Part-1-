import express from 'express'
const route = express.Router();
import {createBook, updateBook, getBook, deleteBook} from '../controller/book.controller.js'




route.get('/books/:id', getBook) ;
route.post('/books', createBook);
route.delete('/books/:id', deleteBook)
route.put('/books/:id', updateBook)


export default route ;