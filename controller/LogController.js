
const connectToDb = require('../config/db');
const Log = require('../models/Logs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken')

const db = connectToDb();

exports.createLog = async (req, res) => {
    try {
        const { service, level, message, metadata } = req.body;

        const log = await Log.create({
            service,
            level,
            message,
            metadata,
            timestamp: new Date()
        });

        res.status(201).json(log);

    } catch (error) {
        res.status(500).json({ message: "Failed to create log" });
    }
};


exports.getLogs = async (req, res) => {
    try {
        const {
            service,
            level,
            page = 1,
            limit = 10
        } = req.query;

        const skip = (page - 1) * limit;

        const matchStage = {};

        if (service) matchStage.service = service;
        if (level) matchStage.level = level;

        const results = await Log.aggregate([
            { $match: matchStage },

            { $sort: { timestamp: -1 } },

            {
                $facet: {
                    metadata: [{ $count: "total" }],
                    data: [
                        { $skip: parseInt(skip) },
                        { $limit: parseInt(limit) }
                    ]
                }
            }
        ]);

        const total = results[0].metadata[0]?.total || 0;

        res.status(200).json({
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            data: results[0].data
        });

    } catch (error) {
        console.error("Error fetching logs:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

exports.getLogStats = async (req, res) => {
    try {
        const stats = await Log.aggregate([
            {
                $group: {
                    _id: "$level",
                    count: { $sum: 1 }
                }
            }
        ]);

        res.json(stats);

    } catch (error) {
        res.status(500).json({ message: "Error fetching stats" });
    }
};