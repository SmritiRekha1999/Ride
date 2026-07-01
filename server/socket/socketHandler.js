const User = require('../models/User')
const Ride = require('../models/Ride')

const socketHandler = (io) => {
    io.on('connection', (socket) => {
        console.log(`New client connected: ${socket.id}`)
        socket.on('driver-online', async (data) => {
            try{
                await User.findByIdAndUpdate(data.userId, {
                    isOnline: true,
                    socketId: socket.id
                })
                console.log(`Driver ${data.userId} is online`)
            } catch(error){
              console.log(error.message)
            }
        })
       socket.on('driver-location-update', async (data) => {
       try {
        if (data.userId) {
        await User.findByIdAndUpdate(data.userId, {
        location: {
          type: 'Point',
          coordinates: [data.lng, data.lat]
        }
        })
        }
        if (data.rideId) {
        io.to(data.rideId).emit('driver-location', {
        lat: data.lat,
        lng: data.lng
       })
       }
       } catch (error) {
       console.log(error.message)
       }
       })
        socket.on('join-ride-room', (data) => {
            socket.join(data.rideId)
            console.log(`User joined ride room ${data.rideId}`)
        })
        socket.on('ride-requested', async(data) => {
            try {
                const driver = await User.findById(data.driverId)
                if(driver && driver.socketId) {
                    io.to(driver.socketId).emit('new-ride-request', {
                        rideId: data.rideId,
                        pickup: data.pickup,
                        drop: data.drop,
                        fare: data.fare
                    })
                }
            } catch(error) {
                console.log(error.message)
            }
        })
        socket.on('accept-ride', async (data) => {
  try {
    console.log('accept-ride received:', data)
    await Ride.findByIdAndUpdate(data.rideId, {
      status: 'accepted',
      driver: data.driverId
    })
    console.log('emitting ride-accepted to room:', data.rideId)
    io.to(data.rideId.toString()).emit('ride-accepted', {
      driverId: data.driverId,
      rideId: data.rideId
    })
    console.log('ride-accepted emitted')
  } catch (error) {
    console.log(error.message)
  }
})
        socket.on('disconnect', async() => {
            try {
                await User.findOneAndUpdate(
                  {socketId: socket.id},
                  {isOnline: false, socketId: null}
                )
                console.log(`Client disconnected: ${socket.id}`)
            } catch(error) {
                console.log(error.message)
            }
        })
    })
}

module.exports = socketHandler