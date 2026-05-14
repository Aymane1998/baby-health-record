import { Router } from "express";
import {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
  getPatientDetails,
} from "../conrollers/patients.controller.js";
import { getVaccinesByPatientId, CreateVaccineForPatient, updateVaccineById, deleteVaccineById } from "../conrollers/vaccines.controller.js";

const router = Router();

router.get("/", getPatients);
router.get("/:id/details", getPatientDetails);
router.get("/:id/vaccines", getVaccinesByPatientId);
router.post("/:id/vaccines", CreateVaccineForPatient);
router.put("/vaccines/:id", updateVaccineById);
router.delete("/vaccines/:id", deleteVaccineById);
router.get("/:id", getPatientById);
router.post("/", createPatient);
router.put("/:id", updatePatient);
router.delete("/:id", deletePatient);

export default router;