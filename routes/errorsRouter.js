//External Modules
import express from "express"

//Local Modules
import { pageNotFound } from "../controllers/errors.js"

const errorsRouter = express.Router()

errorsRouter.use(pageNotFound)

export default errorsRouter