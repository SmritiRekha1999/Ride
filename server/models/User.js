const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
name: {
    type: String,
    required: true,
    trim: true
},
email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
},
password: {
    type: String,
    required: true,
    minLength: 6
},
role: {
    type: String,
    enum: ['rider', 'driver'],
    default: 'rider'
},
isOnline: {
    type: Boolean,
    default: false
},
socketId: {
    type: String,
    default: null
},
location: {
    type: {
        type: String,
        default: 'Point'
    },
    coordinates: {
        type: [Number],
        default: [0,0]
    }
}
}, {
    timestamps: true
}
)

const User = mongoose.model('User', userSchema)

module.exports = User