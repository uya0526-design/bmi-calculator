# BMI Calculator / BMI計算ツール

> A simple CLI tool to calculate BMI, built with TypeScript as a learning project.
>
> TypeScript学習を目的として作成した、CLIで動くBMI計算ツールです。

---

## Demo / デモ

```
$ npm start

身長(cm)を入力してください：170
体重(kg)を入力してください：70
BMIの計算結果: 24.22(標準)
```

---

## BMI Classification / BMI判定基準

| BMI | 判定 / Label |
|-----|-------------|
| < 18.5 | 痩せ / Underweight |
| 18.5 – 24.9 | 標準 / Normal |
| ≥ 25.0 | 肥満 / Obese |

---

## Tech Stack / 使用技術

- [TypeScript](https://www.typescriptlang.org/)
- [Node.js](https://nodejs.org/) — `readline` module
- [Vitest](https://vitest.dev/) — unit testing

---

## Getting Started / セットアップ

### Prerequisites / 前提条件

- Node.js 18+
- npm

### Install / インストール

```bash
git clone https://github.com/uya0526-design/bmi-calculator.git
cd bmi-calculator
npm install
```

### Run / 実行

```bash
npm start
```

### Test / テスト

```bash
npm test
```

---

## Project Structure / ファイル構成

```
bmi-calculator/
├── src/
│   ├── index.ts          # Entry point / エントリーポイント
│   ├── calculator.ts     # BMI logic / 計算・判定ロジック
│   └── types.ts          # Type definitions / 型定義
│   └── __tests__/
│       ├── calculator.test.ts   # Unit tests / ユニットテスト
│       └── types.test.ts        # Type tests (skipped) / 型テスト（保留）
├── .gitignore
├── package.json
├── tsconfig.json
├── LEARNING_LOG.md       # Learning notes / 学習記録
└── README.md
```

---

## Learning Notes / 学習記録

詳細な学習記録は [LEARNING_LOG.md](./LEARNING_LOG.md) を参照してください。

For detailed learning notes, see [LEARNING_LOG.md](./LEARNING_LOG.md).
