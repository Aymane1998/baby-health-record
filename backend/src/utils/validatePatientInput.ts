type PatientInput={
    first_name?: string,
    last_name?: string,
    birth_date?: string,
}

export const validatePatientInput = (patient: PatientInput) => {
    if(!patient.first_name){
        throw new Error("First name is required");
    }
    if(!patient.last_name){
        throw new Error("Last name is required");
    }
    if(!patient.birth_date){
        throw new Error("Date of birth is required");
    }
    return true;
}