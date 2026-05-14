const REQUIRED_VACCINES = [
    {
      month: 0,
      vaccine: "BCG",
    },
  
    {
      month: 2,
      vaccine: "DTP",
    },
  
    {
      month: 4,
      vaccine: "POLIO",
    },
  ];
  
  export const checkOverdueVaccines = (
    ageInMonths: number,
    patientVaccines: string[]
  ) => {
    return REQUIRED_VACCINES
      .filter(vaccine => {
        return (
          ageInMonths >= vaccine.month &&
          !patientVaccines.includes(vaccine.vaccine)
        );
      })
      .map(vaccine => vaccine.vaccine);
  };