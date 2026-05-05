const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
    service: {
        type: String,
        required: true,
        trim: true
    },
    level: {
        type: String,
        enum: ['info', 'warn', 'error'],
        default: 'info'
    },
    message: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    },
    metadata: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    }
}, {
    timestamps: true 
});


LogSchema.index({ timestamp: -1 });
LogSchema.index({ level: 1 });
LogSchema.index({ service: 1 });

const Log = mongoose.model('Log', LogSchema);

module.exports = Log;