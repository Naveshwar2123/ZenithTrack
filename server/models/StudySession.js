const mongoose = require('mongoose');

const StudySessionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    label: {
        type: String,
        default: 'Study Session'
    },
    date: {
        type: String, // YYYY-MM-DD
        required: true
    },
    duration: {
        type: Number, // in seconds
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('StudySession', StudySessionSchema);
