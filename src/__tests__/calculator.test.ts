// --- __tests__/calculator.test.ts ---

import { describe, it, expect } from "vitest";
import { calculateBmi, getBmiLabel } from "../calculator";
import type { Height, Weight, BmiResult, BmiLabel, BmiOutput } from "../types";

describe("calculateBmi", () => {
    it("身長と体重からBMIを計算できる", () => {
        const height: Height = 170;
        const weight: Weight = 70;
        const bmiResult = calculateBmi(height, weight);
        // expect(bmiResult).toBeTypeOf("object");
        expect(bmiResult.bmi).toBeCloseTo(24.22);
        expect(bmiResult.label).toBe("標準");
    });
});

describe("getBmiLabel", () => {
    it("BMIが肥満の場合は肥満と判定される", () => {
        const bmiResult: BmiResult = 25;
        const bmiLabel = getBmiLabel(bmiResult);
        expect(bmiLabel).toBe("肥満"); // 肥満判定チェック
    });
    it("BMIが痩せの場合は痩せと判定される", () => {
        const bmiResult: BmiResult = 18.49;
        const bmiLabel: BmiLabel = getBmiLabel(bmiResult);
        expect(bmiLabel).toBe("痩せ"); // 痩せ判定チェック
    });
    it("BMIが標準の下限の場合は標準と判定される", () => {
        const bmiResult: BmiResult = 18.5;
        const bmiLabel: BmiLabel = getBmiLabel(bmiResult);
        expect(bmiLabel).toBe("標準"); // 標準判定チェック
    });
    it("BMIが標準の上限の場合は標準と判定される", () => {
        const bmiResult: BmiResult = 24.99;
        const bmiLabel: BmiLabel = getBmiLabel(bmiResult);
        expect(bmiLabel).toBe("標準"); // 標準判定チェック
    });
});
