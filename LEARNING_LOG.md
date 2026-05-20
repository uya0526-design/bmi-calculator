# BMI計算ツール 学習進捗ログ

**日付：** 2026年5月20日  
**使用技術：** TypeScript / Node.js / readline

---

## 成果物の構成

```
bmi-calculator/
├── src/
│   ├── index.ts       # エントリーポイント・CLIの入出力
│   ├── calculator.ts  # BMI計算・判定ロジック
│   └── types.ts       # 型定義
├── package.json
├── tsconfig.json
└── LEARNING_LOG.md
```

---

## 自分で実装した部分

### types.ts
- 身長・体重・BMI数値・判定ラベルを別々の型として定義した
- `BmiLabel` にユニオン型（`"痩せ" | "標準" | "肥満"`）を使った
- 計算結果と判定ラベルをまとめる `BmiOutput` 型をオブジェクト型で定義した
- すべての型に `export` を付けて他ファイルから使えるようにした

### calculator.ts
- `calculateBmi` と `getBmiLabel` に関数を分けて実装した
- cm → m への変換（`height / 100`）と二乗（`** 2`）を正しく組み合わせた
- `getBmiLabel` は内部でしか使わないため `export` を付けないと判断した
- `import type` を使って型だけのインポートを明示した
- オブジェクトのプロパティ名と変数名が同じ場合のショートハンド（`{ bmi, label }`）を使った

### index.ts
- `readline.createInterface` でインターフェースを作成した
- `rl.question` のコールバックのネストで、身長→体重の順に入力を受け取った
- `isNaN(Number(...))` で文字列入力のバリデーションを自分で考えて実装した
- `Number()` で文字列を数値に変換した
- `toFixed(2)` でBMIの小数桁数を整えた
- `Height` / `Weight` 型を変数に明示的に注釈した

---

## AIに頼った部分・AIから教わったこと

### 型の設計について
- タプルとオブジェクト型の違い（`[number, string]` vs `{ bmi: number, label: string }`）
- オブジェクト型の方がプロパティ名で意味が伝わり読みやすいこと

### TypeScriptの仕様について
- **型エイリアス（number alias）の限界**：`Height = number` と `Weight = number` はどちらも実体は `number` のため、引数を逆に渡してもコンパイルエラーにならない（構造的型付けの特性）
- より厳密に区別したい場合は「Branded Types」というテクニックがあるが、入門段階では不要

### tsconfig.json の設定について
- 各オプションの意味（`module`・`target`・`strict`・`types` など）
- `verbatimModuleSyntax`：`import type` の使用を強制するオプション。`"module": "commonjs"` との相性が悪いためコメントアウトした

### package.json の設定について
- `"type": "module"` と `"type": "commonjs"` の違いとESモジュール / CommonJSの関係
- `tsconfig.json` の `"module"` と `package.json` の `"type"` は揃える必要があること

---

## 詰まった場所と解決方法

### 1. `require` がエラーになる
**原因：** `package.json` と `tsconfig.json` が空で、`@types/node` がインストールされていなかった  
**解決：**
1. PowerShellの実行ポリシーを変更（`Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process`）
2. `npm init -y` でpackage.jsonを初期化
3. `tsc --init` でtsconfig.jsonを生成
4. `npm install -D typescript ts-node @types/node` でパッケージをインストール

### 2. PowerShellでnpmが実行できない
**原因：** PowerShellのデフォルト実行ポリシーが `Restricted`（スクリプト実行禁止）になっていた  
**解決：** `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process` でセッション内のみ許可した

### 3. `package.json` の `"type"` と `tsconfig.json` の `"module"` が不一致
**状況：** `package.json` が `"type": "module"`、`tsconfig.json` が `"module": "commonjs"` でずれていた  
**解決：** `package.json` を `"type": "commonjs"` に変更して統一した

### 4. `rl.close()` の位置バグ
**状況：** `rl.close()` を外側のコールバックの末尾に書いていたため、内側の `rl.question` が完了する前に readline が閉じられてしまっていた  
**気づき：** `rl.question` は非同期処理なので、コールバックの外に書いても「内側の処理が終わった後」にはならない  
**解決：** `rl.close()` を内側のコールバック内（すべての処理が終わる場所）に移した

---

## 今後の発展テーマ（メモ）

- 入力値のさらなるバリデーション（0以下の数値を弾くなど）
- `Promise` / `async-await` でコールバックのネストを解消する書き方
- Branded Types で `Height` と `Weight` を厳密に区別する方法

---

## テスト実装編（Vitest）

**日付：** 2026年5月20日  
**使用技術：** Vitest

### テストファイルの構成

```
src/
├── __tests__/
│   ├── calculator.test.ts   # BMI計算・判定ロジックのテスト（実装済み）
│   └── types.test.ts        # 型のテスト（describe.skip で保留中・学習記録として残す）
```

---

### 自分で実装した部分

#### calculator.test.ts
- `describe` / `it` / `expect` の構造を自分で組み立てた
- `getBmiLabel` をテストのために `export` に変更した
- `toBe` で具体的な期待値を検証するテストを書いた
- 境界値（`18.49` / `18.5` / `24.99` / `25`）を自分で選んでテストした
- 3つの判定区分それぞれについて独立した `it` ブロックに分けた
- `toBeCloseTo` で浮動小数点の誤差を考慮した検証を行った

#### types.test.ts（学習記録として保留）
- `describe.skip` を使ってテストを除外しつつファイルを残した
- コメントで「型はコンパイル時に保証されるためテスト不要」という気づきを記録した

---

### AIに頼った部分・AIから教わったこと

- Vitest の導入手順（`npm install -D vitest`、`package.json` への `"test": "vitest run"` 追加）
- テストファイルの配置慣習（`__tests__` フォルダ、`*.test.ts` の命名）
- `describe` / `it` / `expect` の基本構造の説明
- テストフレームワーク選定（JestとVitestの比較）

---

### 学んだこと

#### テストの本質
- **TypeScriptの型はランタイムに存在しない**：型のテストはコンパイラがすでに保証しているため、Vitestのようなランタイムテストで確認する意味はない
- **`toBeOneOf` では正しさを検証できない**：3つのうちどれかに一致すればパスするため、間違った値が返っても検出できない。`toBe` で具体的な期待値を指定することが重要

#### テストの設計
- **1ケース1テスト**：複数ケースを1つの `it` にまとめると、失敗箇所の特定が困難になる。分けることでどの条件でテストが壊れているかが一目で分かる
- **境界値テスト**：`18.5` や `25` などの閾値の前後を検証することで、分岐ロジックの正しさを確認できる

#### Vitestのマッチャー
| マッチャー | 用途 |
|---|---|
| `toBe(value)` | 値が完全一致することを検証 |
| `toBeCloseTo(value)` | 浮動小数点の誤差を許容して比較 |
| `toBeTypeOf(type)` | 型を検証（ランタイム）※TypeScriptでは基本不要 |
| `toBeOneOf([...])` | 配列のいずれかに一致することを検証（正しさの保証にはならない） |

#### テスト除外の方法
- **`describe.skip`**：ファイルを残したままテストを保留にする。削除したくない学習記録に適している
- **ファイル削除**：空ファイルや不要なテストは削除が最もシンプル
- **`vitest.config.ts` の `exclude`**：複数ファイルをまとめて除外したいときに使う
