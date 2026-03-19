import Clinic from "../model/clinicModel.js";

export const registerClinic = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const clinic = new Clinic({ name, email, password });
    const clinicExists = await Clinic.findOne({ email });
    if (clinicExists) {
      return res
        .status(400)
        .json({ message: "Clinic with this email already exists" });
    }
    const savedClinic = await clinic.save();
    console.log(savedClinic);
    res.status(201).json({ message: "Clinic registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error registering clinic", error });
  }
};
