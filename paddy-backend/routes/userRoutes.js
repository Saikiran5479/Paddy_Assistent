import express from "express";
import User from "../models/User.js";

const router = express.Router();

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
router.post("/register", async (req, res) => {
    const { username, password, phonenumber, village, plantingDate } = req.body;

    if (!username || !password || !phonenumber || !village || !plantingDate) {
        return res.status(400).json({ message: "Please add all fields" });
    }

    // Check if user exists (by phonenumber)
    const userExists = await User.findOne({ phonenumber });
    if (userExists) {
        return res.status(400).json({ message: "A user with this phone number already exists. Please login instead." });
    }

    try {
        const user = await User.create({
            username,
            password,
            phonenumber,
            village,
            plantingDate,
        });

        if (user) {
            res.status(201).json({
                _id: user.id,
                username: user.username,
                phonenumber: user.phonenumber,
                village: user.village,
                plantingDate: user.plantingDate,
            });
        } else {
            res.status(400).json({ message: "Invalid user data" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Auth user & get profile
// @route   POST /api/users/login
// @access  Public
router.post("/login", async (req, res) => {
    const { username, phonenumber } = req.body;

    if (!username || !phonenumber) {
        return res.status(400).json({ message: "Please provide both name and phone number" });
    }

    try {
        const user = await User.findOne({ username, phonenumber });

        if (user) {
            res.json({
                _id: user.id,
                username: user.username,
                phonenumber: user.phonenumber,
                village: user.village,
                plantingDate: user.plantingDate,
            });
        } else {
            res.status(401).json({ message: "Invalid credentials. Please check your name and phone number." });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get all users
// @route   GET /api/users
// @access  Public
router.get("/", async (req, res) => {
    try {
        const users = await User.find({});
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
