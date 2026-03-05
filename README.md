# ユーザー管理システム (sekkeishonextjs)

本プロジェクトは、**Next.js (App Router)** と **Laravel API** を連携させた、スケーラブルなユーザー管理システム（検索・登録・編集・エクスポート）のフロントエンド実装です。

## 1. 技術スタック

- **Framework**: Next.js 15 (App Router)
- **Library**: React 19
- **Language**: TypeScript (厳密な型定義)
- **Styling**: Tailwind CSS
- **API Communication**: Fetch API (カスタムクライアント実装)

---

## 2. 設計思想 (Architectural Principles)

本プロジェクトでは、保守性と拡張性を高めるために **Layered Architecture（レイヤード設計）** を採用しています。

- **関心の分離 (Separation of Concerns)**: UI、ビジネスロジック、API通信を完全に分離。
- **型安全 (Type Safety)**: APIレスポンスからUIコンポーネントまで、一貫した型定義を適用。
- **マッピング (utils\mappers\userSearchMapper.ts)**: APIの生のデータ (Raw Data) を、フロントエンドで扱いやすいドメインモデルへ変換して使用。

---

## 3. ディレクトリ構造と責務

### 📂 `app/` (Routing Layer)

- **責務**: ルーティング定義とページエントリーポイント。
- **ルール**: `page.tsx` は可能な限り薄く保ち、ロジックは記述せずコンテナを呼び出すのみに留めます。

### 📂 `components/users/containers/` (Container Layer)

- **責務**: 特定の画面の「司令塔」。
- **役割**: カスタムフックから状態を取得し、複数のUIコンポーネントへデータを分配します。

### 📂 `components/users/ui/` (UI Layer)

- **責務**: 純粋な表示用コンポーネント。
- **ルール**: 内部で直接APIを叩かず、props経由でのみ制御されます。

### 📂 `hooks/` (Service / Logic Layer)

- **責務**: ビジネスロジック、状態管理（useState/useEffect）、API実行、データ変換。
- **主要フック**: `useUserSearch`, `useUserRegister`, `useUserEdit` など。

### 📂 `utils/api/` (Infrastructure Layer)

- `apiClient.ts`: 共通の fetch ラッパー。response.ok の検証とエラーハンドリングを一元管理。
- `userApi.ts`: 各エンドポイントの呼び出し定義。
- `errorNormalizer.ts`: Laravelのバリデーションエラー(422)をフロントエンド用の型に正規化。

### 📂 `types/` (Type Safety Layer)

APIの仕様変更に強い設計にするため、型を以下の3層に分離しています：

1. **API Types**: バックエンドとの契約（主に snake_case）。
2. **Domain Types**: アプリケーション内部で使用する正規化されたモデル。
3. **Component Types**: UIコンポーネント専用の Props 定義。

---

## 4. データフロー (Data Flow)

データの流れは常に一方向であり、以下の順序で処理されます：

1. **UI Component** (ユーザー操作)
2. **Container** (イベントハンドリング)
3. **Custom Hook** (ロジック実行・APIリクエスト)
4. **userApi / apiClient** (通信実行)
5. **Laravel API** (サーバー処理)

**※ポイント**: APIから取得した Raw データは、必ず **Transformer (Mapper)** を通して整形してから UI へ渡されます。

---

## 5. エラーハンドリングとバリデーション

- **バリデーションエラー (422)**:
  Laravelからのレスポンスを `errorNormalizer.ts` で整形し、`FieldErrorWrapper.tsx` を通じて各入力フィールドにリアルタイムでフィードバックを表示します。
- **システムエラー**:
  予期せぬエラーは一括してキャッチし、ユーザーへの通知とログ出力を行います。

---

## 6. コーディング規約

- UIコンポーネント内に直接APIリクエストを記述しない。
- `page.tsx` にビジネスロジックを記述しない。
- マジックナンバーやマジック文字列を避け、`constants/` や `config/`で定義する。
- 共通化可能なロジックは Hooks または Utils へ抽象化する。

---

## 7. セットアップ

- フロントエンド (sekkeishonextjsフォルダで)

  # インストール: npm install

  # 起動: npm run dev (http://localhost:3000/users/search)

- バックエンド (sekkeiShoLrvlApiフォルダで)

  # サーバー起動: php artisan serve

---
