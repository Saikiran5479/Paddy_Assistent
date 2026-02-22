import Farmer from "../models/Farmer.js";

// @desc    Get all farmers
// @route   GET /api/farmers
// @access  Public
export const getAllFarmers = async (req, res) => {
    try {
        const farmers = await Farmer.find({});
        res.json(farmers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new farmer
// @route   POST /api/farmers
// @access  Public
export const createFarmer = async (req, res) => {
    try {
        const { name, village, phone, soilType, season, paddyVariety, sowingDate } = req.body;

        if (!name || !village || !phone || !soilType || !season || !paddyVariety || !sowingDate) {
            return res.status(400).json({ message: "Please fill all required fields" });
        }

        const farmer = await Farmer.create({
            name,
            village,
            phone,
            soilType,
            season,
            paddyVariety,
            sowingDate,
        });

        res.status(201).json(farmer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get farmer profile
// @route   GET /api/farmers/:id
// @access  Public
export const getFarmer = async (req, res) => {
    try {
        const farmer = await Farmer.findById(req.params.id);
        if (farmer) {
            res.json(farmer);
        } else {
            res.status(404).json({ message: "Farmer not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update farmer profile
// @route   PUT /api/farmers/:id
// @access  Public
export const updateFarmer = async (req, res) => {
    try {
        const farmer = await Farmer.findById(req.params.id);

        if (farmer) {
            farmer.name = req.body.name || farmer.name;
            farmer.village = req.body.village || farmer.village;
            farmer.phone = req.body.phone || farmer.phone;
            farmer.soilType = req.body.soilType || farmer.soilType;
            farmer.season = req.body.season || farmer.season;
            farmer.paddyVariety = req.body.paddyVariety || farmer.paddyVariety;
            farmer.sowingDate = req.body.sowingDate || farmer.sowingDate;

            const updatedFarmer = await farmer.save();
            res.json(updatedFarmer);
        } else {
            res.status(404).json({ message: "Farmer not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
