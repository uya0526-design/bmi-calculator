// --- __tests__/types.test.ts ---

import { describe, it, expect } from "vitest";
import type { Height, Weight, BmiResult, BmiLabel, BmiOutput } from "../types";

// 型はコンパイル時に保証されているのでテスト自体が不要（学習のために残す）
describe.skip("types", () => {
    it("型が正しいときはエラーが発生しない", () => {
        const height: Height = 170;
        expect(height).toBeTypeOf("number");
        const weight: Weight = 70;
        expect(weight).toBeTypeOf("number");
        const bmiResult: BmiResult = 24.22;
        expect(bmiResult).toBeTypeOf("number");
        const bmiLabel: BmiLabel = "標準";
        expect(bmiLabel).toBeOneOf(["痩せ", "標準", "肥満"]);
        const bmiOutput: BmiOutput = {
            bmi: bmiResult,
            label: bmiLabel
        };
        expect(bmiOutput).toBeTypeOf("object");
        expect(bmiOutput.bmi).toBeTypeOf("number");
        expect(bmiOutput.label).toBeOneOf(["痩せ", "標準", "肥満"]);
    });
});
