import { Router } from "express";
import Donor from "../models/Donor.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const donors = await Donor.find().sort({ createdAt: -1 });
    res.json(donors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, age, gender, bloodGroup, phone, email, city } = req.body;
    if (!name || !age || !gender || !bloodGroup || !phone || !city) {
      return res.status(400).json({ message: "Please fill all required fields." });
    }
    if (!/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({ message: "Phone number must contain 10 digits." });
    }
    const donor = await Donor.create({ name, age, gender, bloodGroup, phone, email, city });
    res.status(201).json(donor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/search", async (req, res) => {
  try {
    const filter = { available: true };
    if (req.query.bloodGroup) filter.bloodGroup = req.query.bloodGroup;
    if (req.query.city) filter.city = { $regex: req.query.city, $options: "i" };
    const donors = await Donor.find(filter);
    res.json(donors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
