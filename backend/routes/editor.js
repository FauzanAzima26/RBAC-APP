import express from 'express'
import { verifyToken, checkRole } from '../middleware/auth.js'

const router = express.Router()

router.get('/dashboard', verifyToken, checkRole(['editor']), (req, res) => {
  res.json({ message: 'Welcome, Editor!' })
})

export default router
