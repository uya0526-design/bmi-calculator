// --- calculator.ts ---

import type { Height, Weight, BmiResult, BmiLabel, BmiOutput } from "./types";

// BMIの計算を行う関数
export function calculateBmi(height: Height, weight: Weight): BmiOutput {
    const bmi = weight / (height / 100) ** 2;
    const label = getBmiLabel(bmi);
    return { bmi, label };
}

// BMIの判定ラベルを取得する関数
export function getBmiLabel(bmi: BmiResult): BmiLabel {
    if (bmi < 18.5) return "痩せ"; // 18.5未満は痩せているとされる
    if (bmi < 25) return "標準"; // 18.5以上25未満は標準とされる
    return "肥満"; // 25以上は肥満とされる
}
