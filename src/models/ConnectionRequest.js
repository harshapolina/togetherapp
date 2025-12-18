const mongoose = require('mongoose')

const connectionRequestSchema = new mongoose.Schema({
    fromUserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'togetherapp',
        required: true
    },
    toUserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'togetherapp',
        required: true
    },
    status: {
        type: String,
        enum: ['ignored', 'interested', 'accepted', 'rejected'],
        required: true
    }
}, {
    timestamps: true
})

// Prevent duplicate requests between same users
// connectionRequestSchema.index({ fromUserId: 1, toUserId: 1 }, { unique: true })

const ConnectionRequest = mongoose.model('ConnectionRequest', connectionRequestSchema)

module.exports = ConnectionRequest