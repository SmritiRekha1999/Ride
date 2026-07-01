const Ride = require('../models/Ride')
const User = require('../models/User')

const createRide = async (req, res) => {
    try {
        const { pickup, drop, fare } = req.body
        const riderId = req.user.userId

        const availableDriver = await User.findOne({
            role: 'driver',
            isOnline: true
        })
        if(!availableDriver) {
            return res.status(404).json({message: 'No drivers available'})
        }

        const ride = await Ride.create({
            rider: riderId,
            driver: availableDriver._id,
            pickup, drop, fare, status: 'requested'
        }) 
        res.status(201).json({
            message: 'Ride created successfully', ride
        })
    }  catch(error) {
        res.status(500).json({message: error.message})
    }
}

       const acceptRide = async (req, res) => {
        try {
            const ride = await Ride.findByIdAndUpdate(
                req.params.id,
                {status: 'accepted'},
                {new: true}
            )
            if(!ride) {
                return res.status(404).json({message: 'Ride not found'})
            }
            res.status(200).json({message: 'Ride accepted', ride})
        } catch(error) {
            res.status(500).json({message: error.message})
        }
       }

       const startRide = async (req, res) => {
        try {
            const ride = await Ride.findByIdAndUpdate(
                req.params.id,
                {status: 'started'},
                {new: true}
            )
            if(!ride) {
                return res.status(404).json({message: 'Ride not found'})
            }

            const io = req.app.get('io')
            io.to(ride._id.toString()).emit('ride-started', { rideId: ride._id })

            res.status(200).json({message: 'Ride started', ride})
        } catch(error) {
            res.status(500).json({message: error.message})
        }
       }

       const completeRide = async (req, res) => {
        try {
            const ride = await Ride.findByIdAndUpdate(
                req.params.id,
                {status: 'completed'},
                {new: true}
            )
            if(!ride) {
                return res.status(404).json({message: 'Ride not found'})
            }
            
            const io = req.app.get('io')
            io.to(ride._id.toString()).emit('ride-completed', { rideId: ride._id })

            res.status(200).json({message: 'Ride completed', ride})
        } catch(error) {
            res.status(500).json({message: error.message})
        }
       }

       const getRideHistory = async (req, res) => {
        try {
            const userId = req.user.userId
            const rides = await Ride.find({
                $or: [{rider: userId}, {driver: userId}]
            }).populate('rider', 'name email').populate('driver', 'name email')
            res.status(200).json({rides})
        } catch(error) {
            res.status(500).json({message: error.message})
        }
       }

       module.exports = { createRide, acceptRide, startRide, completeRide, getRideHistory }