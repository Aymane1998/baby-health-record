import { Router } from "express";
import {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
} from "../conrollers/patients.controller.js";
import { getVaccinesByPatientId, CreateVaccineForPatient } from "../conrollers/vaccines.controller.js";

const router = Router();

router.get("/", getPatients);
router.get("/:id/vaccines", getVaccinesByPatientId);
router.post("/:id/vaccines", CreateVaccineForPatient);
router.get("/:id", getPatientById);
router.post("/", createPatient);
router.put("/:id", updatePatient);
router.delete("/:id", deletePatient);

export default router;