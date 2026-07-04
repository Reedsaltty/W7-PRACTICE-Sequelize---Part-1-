import express from 'express'
import { createAuthor } from '../controller/author.controller.js'

const route = express.Router()

route.post('/authors', createAuthor)

export default route ;