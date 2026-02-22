import mongoose from "mongoose";

const farmerSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        village: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
            required: true,
            unique: true,
        },
        soilType: {
            type: String,
            required: true,
        },
        season: {
            type: String,
            required: true,
        },
        paddyVariety: {
            type: String,
            required: true,
        },
        sowingDate: {
            type: Date,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const Farmer = mongoose.model("Farmer", farmerSchema);

export default Farmer;
