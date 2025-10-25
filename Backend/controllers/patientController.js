import Patient from "../models/Patient.js";
import User from "../models/User.js";
import Medicine from "../models/Medicine.js";

// 1️⃣ Get All Patients
export const getPatients = async (req, res) => {
    try {
        const patients = await Patient.find()
            .populate("assignedStaff", "name email role")
            .populate("medicinesAssigned", "name quantity");
        res.json(patients);
    } catch (error) {
        res.status(500).json({ msg: "Server Error" });
    }
};

// 2️⃣ Get Single Patient by ID
export const getPatientById = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id)
            .populate("assignedStaff", "name email role")
            .populate("medicinesAssigned", "name quantity");
        if (!patient) return res.status(404).json({ msg: "Patient not found" });
        res.json(patient);
    } catch (error) {
        res.status(500).json({ msg: "Server Error" });
    }
};

// 3️⃣ Add Patient
export const addPatient = async (req, res) => {
    try {
        const { name, age, disease, assignedStaff, medicinesAssigned } = req.body;
        const newPatient = new Patient({
            name,
            age,
            disease,
            assignedStaff,
            medicinesAssigned
        });
        const savedPatient = await newPatient.save();
        res.json(savedPatient);
    } catch (error) {
        res.status(500).json({ msg: "Server Error" });
    }
};

// 4️⃣ Update Patient
export const updatePatient = async (req, res) => {
    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!patient) return res.status(404).json({ msg: "Patient not found" });
        res.json(patient);
    } catch (error) {
        res.status(500).json({ msg: "Server Error" });
    }
};

// 5️⃣ Delete Patient
export const deletePatient = async (req, res) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);
        if (!patient) return res.status(404).json({ msg: "Patient not found" });
        res.json({ msg: "Patient deleted successfully" });
    } catch (error) {
        res.status(500).json({ msg: "Server Error" });
    }
};
