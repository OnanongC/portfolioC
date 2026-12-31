import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()
const JWT_SECRET = 'infs2012-secret-key'

app.use(cors())
app.use(express.json())

// Middleware: verifies the JWT from the Authorization header.
// Sets req.user = { id } so route handlers know who is logged in.
function authenticate(req, res, next) {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  try {
    req.user = jwt.verify(auth.slice(7), JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

// ── Auth routes ───────────────────────────────────────────────────────────────

// Stub: checks against seeded credentials so the error path works
// TODO Task 1: replace this with real bcrypt + JWT logic

app.post('/api/auth/login', async (req, res) => {
  try {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' })
  }

  const user = await prisma.user.findUnique({ 
    where: { email: email.trim().toLowerCase() }, 
  })

  if (!user || !user.passwordHash) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  const isValidPassword = await bcrypt.compare(password, user.passwordHash)
  if (!isValidPassword) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }
const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' })
res.json({
  token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
  },
})
} catch (err) {
  console.error('login error:', err)
  res.status(500).json({ error: 'Failed to login' })
}
})

// Stub: creates no user but returns the expected shape
// TODO Task 2: replace this with real bcrypt + Prisma logic
app.post('/api/auth/register', async (req, res) => {
  try {
  const { name, email, password } = req.body
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' })
  }

  const normaliazedEmail = email.trim().toLowerCase()
  const existingUser = await prisma.user.findUnique({ 
    where: { email: normaliazedEmail },
  })

  if (existingUser) {
    return res.status(400).json({ error: 'User already exists' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: {
      name: name.trim(),
      email: normaliazedEmail,
      passwordHash: passwordHash,
    },
    select: {
      id: true,
      name: true,
      email: true,
    },
  })

  const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' })
  res.status(201).json({
    token,
    user,
  })
} catch (err) {
  console.error('register error:', err)
  res.status(500).json({ error: 'Failed to register' })
}
})

// ── Review routes ─────────────────────────────────────────────────────────────

// GET /api/reviews — returns all reviews from the database
app.get('/api/reviews', async (req, res) => {
    const reviews = await prisma.review.findMany({ 
      orderBy: { createdAt: 'desc' } })
      res.json(reviews)
    })
    
// Stub: returns success without saving anything
// TODO Task 3: replace this with prisma.review.create
app.post('/api/reviews', authenticate, async (req, res) => {
  try {
    const { productTitle, reviewText, rating } = req.body
    const numberRating = Number(rating)
    if (!productTitle || !reviewText || !numberRating.isNaN(numericRating)) {
      return res
      .status(400)
      .json({ error: 'ProductTitle, reviewText, and rating are required' })
    }
    const review = await prisma.review.create({
      data: {
        productTitle: productTitle.trim(),
        reviewText: reviewText.trim(),
        rating: numberRating,
        userId: req.user.id,
      },
    })

    res.status(201).json(review)
  } catch (err) {
    console.error('create review error:', err)
    res.status(500).json({ error: 'Failed to create review' })
  }
})

// GET /api/reviews/:id — returns a single review by ID
app.get('/api/reviews/:id', authenticate, async (req, res) => {
  const review = await prisma.review.findUnique({
    where: { id: parseInt(req.params.id) },
  })
  if (!review) return res.status(404).json({ error: 'Not found' })
  res.json(review) // ← No ownership check!
})

app.listen(3001, () => console.log('Server running on http://localhost:3001'))
