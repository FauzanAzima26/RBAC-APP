import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import adminRoutes from './routes/admin.js'
import editorRoutes from './routes/editor.js'
import userRoutes from './routes/user.js'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

app.use('/admin', adminRoutes)
app.use('/editor', editorRoutes)
app.use('/user', userRoutes)

app.get('/', (req, res) => res.send('RBAC API running ✅'))

const PORT = process.env.PORT || 8080
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`))
