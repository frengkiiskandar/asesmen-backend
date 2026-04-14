import express from 'express'

const router = express.Router()
import { verifyToken } from '../middleware/verifyToken.js'

// controller import
import { getUser, getUserById,register,updateUser,login, deleteUser ,logout} from '../controller/user.js'

router.post('/login',login )
router.delete('/logout',logout )

// controller crud
router.get('/users', getUser )
router.get('/users/:id', getUserById )
router.post('/users',register )
router.patch('/users/:id',verifyToken, updateUser )
router.delete('/users/:id',deleteUser )

export default router