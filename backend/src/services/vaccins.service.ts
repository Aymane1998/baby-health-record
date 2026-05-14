import pool from '../db/index.js';

export const findVaccinesByPatientId =  async (patientId:number)=>{
    const result = await pool.query(
        `
        SELECT * FROM vaccines
        WHERE patient_id = $1
        ORDER BY id ASC`,[patientId] 
    );
    return result.rows;
}

export const createVaccineForPatient = async (patientId:number, vaccineName: string, vaccinationDate: string)=>{
    const result = await pool.query(
        `
        INSERT INTO vaccines (
        patient_id, vaccine_name, vaccination_date
        )
        VALUES (
        $1, $2, $3
        ) RETURNING *`, [patientId, vaccineName, vaccinationDate]
    );
    return result.rows[0];
}

export const updateVaccine = async(vaccineId:number, vaccineName:string, vaccinationDate: string)=>{
    const result = await pool.query(
        `
        UPDATE vaccines
        SET vaccine_name = $1, vaccination_date = $2
        WHERE id = $3
        RETURNING *
         `, [vaccineName, vaccinationDate, vaccineId]
    );
    return result.rows[0];
}

export const removeVaccine = async (id:number)=>{
    const result = await pool.query(
        `
        DELETE FROM vaccines 
        WHERE id = $1 RETURNING *`, [id]
    );
    return result.rows[0];
}