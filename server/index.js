const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const http = require('http')
const {Server} = require('socket.io')
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const rideRoutes = require('./routes/rideRoutes')
const socketHandler = require('./socket/socketHandler')

dotenv.config()
connectDB()

const app = express()
const server = http.createServer(app)

const allowedOrigins = [
    'http://localhost:5173',
    process.env.CLIENT_URL
].filter(Boolean)

const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ['GET', 'POST']
    }
})

app.use(cors({
    origin: allowedOrigins
}))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/rides', rideRoutes)

app.get('/', (req, res) => {
    res.send('API is running...')
})

app.set('io', io)
socketHandler(io)

const PORT = process.env.PORT || 5000
server.listen(PORT, () => console.log(`Server is running on port ${PORT}`))
