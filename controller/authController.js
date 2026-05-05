const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.Register = async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ Email: email });

        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            Email: email,
            Password: hashedPassword
        });

        res.status(201).json({ message: "User created successfully" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error registering user" });
    }
};

// LOGIN
exports.Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ Email: email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.Password);

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.secret,
            { expiresIn: "1h" }
        );

        res.status(200).json({ token });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Login error" });
    }
};