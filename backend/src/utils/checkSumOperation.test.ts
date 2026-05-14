import { checkSumOperation } from "./checkSumOperation.js";



describe("checkSumOperation", () => {
    it("should return the sum of two numbers",()=>{
        const result = checkSumOperation(3,7);

        expect(result).toBe(10);
    })
    it("should return the sum of two negative numbers", ()=>{
        const result = checkSumOperation(-5, -10);
        expect (result).toBe(-15);
    })
    it("should return the sum of a positive and a negative number", ()=>{
        const result = checkSumOperation(10, -3);
        expect(result).toBe(7);
    })
    it("should return the sum of two decimal numbers", ()=>{
        const result = checkSumOperation(2.5, 3.7);
        expect(result).toBeCloseTo(6.2);
    })
});