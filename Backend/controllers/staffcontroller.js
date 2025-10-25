import User from "../models/User.js";

// Get all staff
export const getStaff = async (req, res) => {
    try {
        const staff = await User.find({ role: "staff" }).select("-password");
        res.json(staff);
    } catch (error) {
        res.status(500).json({ msg: "Server Error" });
    }
};

// Add new staff
export const addStaff = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ msg: "User already exists" });

        const newUser = new User({ name, email, password, role: "staff" });
        await newUser.save();
        res.json({ msg: "Staff added successfully" });
    } catch (error) {
        res.status(500).json({ msg: "Server Error" });
    }
};
