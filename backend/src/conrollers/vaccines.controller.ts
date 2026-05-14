import { createVaccineForPatient, findVaccinesByPatientId, removeVaccine, updateVaccine } from "../services/vaccins.service.js"
import type { Request, Response } from "express";

export const getVaccinesByPatientId = async(req: Request, res: Response) => {
    try{
        const vaccines = await findVaccinesByPatientId(Number(req.params.id));
        res.status(200).json(vaccines);
    }
    catch(err){
        res.status(500).json({
            message:'error fetching vaccines',
            details: err instanceof Error ? err.message : 'Unknown error'
        });
    }
};

export const CreateVaccineForPatient = async (req:Request, res : Response)=>{
    try {
        const patientId = Number(req.params.id);
        const {vaccine_name, vaccination_date} = req.body;

        if(!vaccine_name || ! vaccination_date){
            return res.status(400).json({
                message : 'All fields are required'
            })
        }

        const vaccine = await createVaccineForPatient(patientId, vaccine_name, vaccination_date);
        res.status(201).json(vaccine);
    }
    catch(err){
        res.status(500).json({
            message : 'Error creating vaccine record',
            details : err instanceof Error ? err.message : 'Unknown error'
        })
    }
}

export const updateVaccineById = async (req: Request, res: Response) => {
    try {
      const { vaccine_name, vaccination_date } = req.body;
  
      if (!vaccine_name || !vaccination_date) {
        return res.status(400).json({
          message: "Vaccine name and vaccination date are required",
        });
      }
  
      const vaccine = await updateVaccine(
        Number(req.params.id),
        vaccine_name,
        vaccination_date
      );
  
      if (!vaccine) {
        return res.status(404).json({
          message: "Vaccine not found",
        });
      }
  
      res.status(200).json({
        message: "Vaccine updated successfully",
        vaccine,
      });
    } catch (err) {
      res.status(500).json({
        message: "Error updating vaccine",
        details: err instanceof Error ? err.message : "Unknown error",
      });
    }
  };
  
  export const deleteVaccineById = async (req: Request, res: Response) => {
    try {
      const vaccine = await removeVaccine(Number(req.params.id));
  
      if (!vaccine) {
        return res.status(404).json({
          message: "Vaccine not found",
        });
      }
  
      res.status(200).json({
        message: "Vaccine deleted successfully",
        vaccine,
      });
    } catch (err) {
      res.status(500).json({
        message: "Error deleting vaccine",
        details: err instanceof Error ? err.message : "Unknown error",
      });
    }
  };
    