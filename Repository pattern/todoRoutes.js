import express from 'express'
import { findAll, findOneById, createOne, updateOne, deletedOne } from "./todoController.js"

const router = express.Router()

router
    .route('/')
    .get(findAll)
    .post(createOne)

router
    .route('/:id')
    .get(findOneById)
    .put(updateOne)
    .delete(deletedOne)

export default router;