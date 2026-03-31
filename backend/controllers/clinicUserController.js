import Clinic from "../model/clinicModel.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const createToken = (_id) => {
  return jwt.sign({ _id }, process.env.JWT_SECRET, { expiresIn: "3d" });
};

export const registerClinic = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const clinic = await Clinic.signup(name, email, password);

    // Generate JWT token
    const token = createToken(clinic.clinicId);
    console.log(clinic);
    res.status(201).json({ email, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const loginClinic = async (req, res) => {
  try {
    const { email, password } = req.body;
    const clinic = await Clinic.login(email, password);
    // Generate JWT token
    const token = createToken(clinic.clinicId);
    res.status(200).json({ message: "Clinic logged in successfully", email, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
