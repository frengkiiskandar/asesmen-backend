import express from 'express'

const diagnosaRouter = express.Router()

import { diagnosa } from '../controller/diagnosa.js'

diagnosaRouter.post('/diagnosa',  diagnosa)

export default diagnosaRouter
