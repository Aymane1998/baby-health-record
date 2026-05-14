import { checkOverdueVaccines } from "./checkOverdueVaccines.js";

describe("checkOverdueVaccines", () => {

  it("should return missing vaccines for a 5 month old patient", () => {

    const result = checkOverdueVaccines(
      5,
      ["BCG"]
    );

    expect(result).toEqual([
      "DTP",
      "POLIO",
    ]);

  });

});