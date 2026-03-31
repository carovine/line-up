import Clinic from "../model/clinicModel.js";

export const registerClinic = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const clinic = await Clinic.signup(name, email, password);
    console.log(clinic);
    res.status(201).json({ message: "Clinic registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error registering clinic", error });
  }
};

export const loginClinic = async (req, res) => {
  try {
    const { email, password } = req.body;
    const clinic = await Clinic.findOne({ email });
    if (!clinic) {
      return res.status(404).json({ message: "Clinic not found" });
    }
    if (clinic.password !== password) {
      return res.status(401).json({ message: "Wrong password" });
    }
    res.status(200).json({ message: "Clinic logged in successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error logging in clinic", error });
  }
};
