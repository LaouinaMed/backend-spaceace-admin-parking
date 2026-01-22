import express, { Router, Request, Response } from "express";
import Parking from "../models/Parking";

const router: Router = express.Router();

// GET all parkings
router.get("/", async (req: Request, res: Response) => {
  try {
    const parkings = await Parking.find();
    res.status(200).json({
      success: true,
      count: parkings.length,
      data: parkings,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || "Error fetching parkings",
    });
  }
});

// GET parking by ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const parking = await Parking.findById(id);

    if (!parking) {
      return res.status(404).json({
        success: false,
        error: "Parking not found",
      });
    }

    res.status(200).json({
      success: true,
      data: parking,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || "Error fetching parking",
    });
  }
});

// CREATE new parking
router.post("/", async (req: Request, res: Response) => {
  try {
    const parkingData = req.body;
    const newParking = new Parking(parkingData);
    await newParking.save();

    res.status(201).json({
      success: true,
      data: newParking,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message || "Error creating parking",
    });
  }
});

// UPDATE parking by ID
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const parking = await Parking.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: false,
    });

    if (!parking) {
      return res.status(404).json({
        success: false,
        error: "Parking not found",
      });
    }

    res.status(200).json({
      success: true,
      data: parking,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message || "Error updating parking",
    });
  }
});

// DELETE parking by ID
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const parking = await Parking.findByIdAndDelete(id);

    if (!parking) {
      return res.status(404).json({
        success: false,
        error: "Parking not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Parking deleted successfully",
      data: parking,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || "Error deleting parking",
    });
  }
});

export default router;
