import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    name: String,
    age: Number,
    disease: String,
    admittedDate: { type: Date, default: Date.now },
    assignedStaff: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    medicinesAssigned: [{ type: mongoose.Schema.Types.ObjectId, ref: "Medicine" }]
});

export default mongoose.model("Patient", patientSchema);
