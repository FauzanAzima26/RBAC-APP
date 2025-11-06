import jwt from 'jsonwebtoken'
import { supabase } from '../supabase.js'

const JWT_SECRET = process.env.JWT_SECRET

export const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ message: 'Missing token' })

  const token = authHeader.split(' ')[1]

  try {
    // verifikasi JWT Supabase
    const decoded = jwt.verify(token, JWT_SECRET)
    const userId = decoded.sub

    // ambil role dari tabel profiles
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single()

    if (error || !profile)
      return res.status(403).json({ message: 'Profile not found' })

    // gabungkan data user + role
    req.user = { ...decoded, role: profile.role }

    next()
  } catch (err) {
    console.error('JWT verification failed:', err.message)
    return res.status(403).json({ message: 'Invalid credentials' })
  }
}

export const checkRole = (roles) => {
  return (req, res, next) => {
    const role = req.user?.role
    if (!roles.includes(role)) {
      return res.status(403).json({ message: 'Access denied' })
    }
    next()
  }
}
