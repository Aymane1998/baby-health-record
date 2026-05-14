import type { Request, Response } from "express";
import pool from "../db/index.js";
import { removePatient, findAllPatients, findPatientById, findPatientDetails } from "../services/patients.service.js";

export const getPatients = async (req: Request, res: Response) => {
  try {
    const patients = await findAllPatients();

  res.status(200).json(patients);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching patients",
      details: err instanceof Error ? err.message : "Unknown error",
    });
  }
};

export const getPatientById = async (req: Request, res: Response) => {
  try {
   const patientById = await findPatientById(Number(req.params.id));

    if (!patientById) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.status(200).json(patientById);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching patient by ID",
      details: err instanceof Error ? err.message : "Unknown error",
    });
  }
};

export const createPatient = async (req: Request, res: Response) => {
  try {
    const { first_name, last_name, birth_date } = req.body;

    if (!first_name || !last_name || !birth_date) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO patients (
        first_name,
        last_name,
        birth_date
      )
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [first_name, last_name, birth_date]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({
      message: "Error creating patient",
      details: err instanceof Error ? err.message : "Unknown error",
    });
  }
};

export const updatePatient = async (req: Request, res: Response) => {
  try {
    const { first_name, last_name, birth_date } = req.body;

    if (!first_name || !last_name || !birth_date) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const result = await pool.query(
      `
      UPDATE patients
      SET
        first_name = $1,
        last_name = $2,
        birth_date = $3
      WHERE id = $4
      RETURNING *
      `,
      [first_name, last_name, birth_date, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.status(200).json({
      message: "Patient updated successfully",
      patient: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({
      message: "Error updating patient",
      details: err instanceof Error ? err.message : "Unknown error",
    });
  }
};

export const deletePatient = async (req: Request, res: Response) => {
  try {
    const deletePatient = await removePatient(Number(req.params.id));

    if (!deletePatient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.status(200).json({
      message: "Patient deleted successfully",
      patient: deletePatient,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error deleting patient",
      details: err instanceof Error ? err.message : "Unknown error",
    });
  }
};

export const getPatientDetails = async (
  req: Request,
  res: Response
) => {
  try {
    const rows = await findPatientDetails(
      Number(req.params.id)
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    const patient = {
      id: rows[0].patient_id,
      first_name: rows[0].first_name,
      last_name: rows[0].last_name,
      birth_date: rows[0].birth_date,

      vaccines: rows
        .filter(row => row.vaccine_id !== null)
        .map(row => ({
          id: row.vaccine_id,
          vaccine_name: row.vaccine_name,
          vaccination_date: row.vaccination_date,
        })),
    };

    res.status(200).json(patient);

  } catch (err) {
    res.status(500).json({
      message: "Error fetching patient details",
      details:
        err instanceof Error
          ? err.message
          : "Unknown error",
    });
  }
};