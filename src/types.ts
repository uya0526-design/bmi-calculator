// --- types.ts ---

// 身長(cm)
export type Height = number;
// 体重(kg)
export type Weight = number;

// BMIの計算結果
export type BmiResult = number;
// BMIの判定ラベル
export type BmiLabel = "痩せ" | "標準" | "肥満";
// BMIの計算結果と判定ラベルのペア
export type BmiOutput = {
    bmi: BmiResult;
    label: BmiLabel;
}
