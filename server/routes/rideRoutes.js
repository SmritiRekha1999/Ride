const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')

const {createRide, acceptRide, startRide, completeRide, getRideHistory} = require('../controllers/rideController')

router.post('/', protect, createRide)
router.put('/:id/accept', protect, acceptRide)
router.put('/:id/start', protect, startRide)
router.put('/:id/complete', protect, completeRide)
router.get('/history', protect, getRideHistory)

module.exports = router