import pool from "../db/index.js";

export const findAllPatients = async () => {
  const result = await pool.query(
    "SELECT * FROM patients ORDER BY id ASC"
  );

  return result.rows;
};

export const findPatientById =  async (id:number)=>{
    const result = await pool.query('SELECT * FROM patients WHERE id =$1',[id]);
    return result.rows[0];
}

export const removePatient = async (id:number)=>{
    const result = await pool.query('DELETE FROM patients WHERE id = $1 RETURNING *',[id]);
    return result.rows[0];
}

export const findPatientDetails = async (patientId: number) => {
  const result = await pool.query(
    `
    SELECT
      patients.id AS patient_id,
      patients.first_name,
      patients.last_name,
      patients.birth_date,

      vaccines.id AS vaccine_id,
      vaccines.vaccine_name,
      vaccines.vaccination_date

    FROM patients

    LEFT JOIN vaccines
      ON patients.id = vaccines.patient_id

    WHERE patients.id = $1
    `,
    [patientId]
  );

  return result.rows;
};