import { validatePatientInput } from "./validatePatientInput.js"


describe ("ValidatePatientInput",()=>{
    it("should retuen true when patient input is valid",()=>{
        const result = validatePatientInput({
            first_name:"Eva",
            last_name:"Dupont",
            birth_date:"1998-03-03"
        })
        expect(result).toBe(true);
    })
    it("should throw an error when first_name is missing", () => {
        expect(() => {
          validatePatientInput({
            last_name: "Dupont",
            birth_date: "2022-05-10",
          });
        }).toThrow("First name is required");
      });

      it("should throw an error when birth_date is missing", () => {
        expect(()=>{
            validatePatientInput({
                first_name:"Eva",
                last_name:"Dupont",
            })
        }).toThrow("Date of birth is required");
      })
})