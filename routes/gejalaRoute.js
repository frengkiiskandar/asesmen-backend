import express from 'express'
import { createGejala, deleteGejala, getGejala, getGejalaById, updateGejala } from '../controller/gejala.js'
const gejalaRoute = express.Router()

gejalaRoute.get('/gejala', getGejala)
gejalaRoute.get('/gejala/:id', getGejalaById)
gejalaRoute.post('/gejala', createGejala)
gejalaRoute.patch('/gejala/:id', updateGejala)
gejalaRoute.delete('/gejala/:id', deleteGejala)

export default gejalaRoute