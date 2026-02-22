import express from "express";
import {
    createFarmer,
    getFarmer,
    updateFarmer,
    getAllFarmers,
} from "../controllers/farmerController.js";

const router = express.Router();

router.get("/", getAllFarmers);
router.post("/", createFarmer);
router.get("/:id", getFarmer);
router.put("/:id", updateFarmer);

export default router;
