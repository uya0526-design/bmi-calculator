// --- index.ts ---

import * as readline from "readline";

import type { Height, Weight } from "./types";
import { calculateBmi } from "./calculator";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 身長と体重の入力
rl.question("身長(cm)を入力してください：", (height: string) => {
    // 身長が数値ではない場合はエラーを表示して終了する
    if (isNaN(Number(height))) {
        console.log("身長は数値で入力してください。");
        // 入力を終了する
        rl.close();
    } else {
        rl.question("体重(kg)を入力してください：", (weight: string) => {
            // 体重が数値ではない場合はエラーを表示して終了する
            if (isNaN(Number(weight))) {
                console.log("体重は数値で入力してください。");
            } else {
                const heightValue: Height = Number(height);
                const weightValue: Weight = Number(weight);
                const bmiResult = calculateBmi(heightValue, weightValue);
                // BMIの計算結果を表示
                console.log("BMIの計算結果: " + bmiResult.bmi.toFixed(2) + "(" + bmiResult.label + ")");
            }
            // 入力を終了する
            rl.close();
        });
    }
});
