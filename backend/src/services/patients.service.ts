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