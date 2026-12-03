import { Router } from "express";
import BloodRequest from "../models/BloodRequest.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const requests = await BloodRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { patientName, bloodGroup, units, hospital, city, contactName, contactPhone, requiredDate, details } = req.body;
    if (!patientName || !bloodGroup || !units || !hospital || !city || !contactName || !contactPhone || !requiredDate) {
      return res.status(400).json({ message: "Please fill all required fields." });
    }
    if (!/^[0-9]{10}$/.test(contactPhone)) {
      return res.status(400).json({ message: "Contact number must contain 10 digits." });
    }

    const trackingId = "BC" + Date.now().toString().slice(-8);
    const request = await BloodRequest.create({
      trackingId, patientName, bloodGroup, units, hospital, city,
      contactName, contactPhone, requiredDate, details
    });
    res.status(201).json(request);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/:trackingId", async (req, res) => {
  try {
    const request = await BloodRequest.findOne({ trackingId: req.params.trackingId.toUpperCase() });
    if (!request) return res.status(404).json({ message: "Request not found." });
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const request = await BloodRequest.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!request) return res.status(404).json({ message: "Request not found." });
    res.json(request);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
