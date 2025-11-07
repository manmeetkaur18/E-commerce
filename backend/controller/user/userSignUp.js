import bcrypt from 'bcryptjs';
import userModel from '../../models/userModel.js';

async function userSignUpController(req, res) {
    try {
        const { email, password, name } = req.body;

        if (!email) throw new Error("Please provide email");
        if (!password) throw new Error("Please provide password");
        if (!name) throw new Error("Please provide name");

        const existingUser = await userModel.findOne({ email });
        if (existingUser) throw new Error("User already exists.");

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const payload = {
            ...req.body,
            role: "GENERAL",
            password: hashedPassword
        };

        const newUser = new userModel(payload);
        const savedUser = await newUser.save();

        res.status(201).json({
            data: savedUser,
            success: true,
            error: false,
            message: "User created successfully!"
        });

    } catch (err) {
        res.status(400).json({
            message: err.message || "User registration failed",
            error: true,
            success: false
        });
    }
}

export default userSignUpController;
