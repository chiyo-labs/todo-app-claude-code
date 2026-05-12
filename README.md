# todo-app-claude-code

Next.js (App Router) + TypeScript + Tailwind CSS で作成した、シンプルなToDoリストWebアプリです。
AIエンジニア講座の課題提出用に、Cursor + Claude Code を使ってゼロから作成しました。

## 主な機能

- タスクの追加
- 完了 / 未完了の切り替え
- タスクの削除
- localStorage への自動保存（ブラウザを閉じてもタスクが残ります）
- タスクが0件のときの案内表示
- スマホでも見やすいレスポンシブUI

## 技術スタック

- [Next.js](https://nextjs.org/) 16 (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- React 19

## ディレクトリ構成

```
todo-app-claude-code/
├── app/
│   ├── globals.css        # Tailwindの読み込みとフォント指定
│   ├── layout.tsx         # ルートレイアウト・メタデータ
│   └── page.tsx           # ToDo画面のコンテナ
├── components/
│   ├── EmptyState.tsx     # タスクが0件のときの案内
│   ├── TodoInput.tsx      # タスク追加フォーム
│   └── TodoItem.tsx       # 個別タスクの表示（完了切替・削除）
├── lib/
│   ├── types.ts           # Todo型の定義
│   └── useTodos.ts        # localStorage連携のカスタムフック
└── README.md
```

## セットアップ

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開くとアプリが表示されます。

## ビルド / 本番起動

```bash
npm run build
npm start
```

## 動作確認のポイント

1. 入力欄にテキストを入れて「追加する」を押すとタスクが追加される
2. チェックボックスで完了 / 未完了が切り替わる（完了時は打ち消し線とグレー表示）
3. 「削除」ボタンでタスクが削除される
4. タスクが0件の場合は案内メッセージが表示される
5. ブラウザを閉じて再度開いてもタスクが残っている（localStorage 保存）

## 設計メモ

- 画面のロジックはクライアントコンポーネント (`app/page.tsx`) に集約しています。
- localStorage へのアクセスは `lib/useTodos.ts` のカスタムフックに閉じ込め、SSR 時に `window` を参照しないようにしています（初回マウント後にハイドレーション）。
- UI部品（入力フォーム / タスク行 / 空状態）は `components/` に分割し、見通しを優先しました。
- タッチ操作しやすいようにボタン・入力欄は高さ十分（最低 44px 以上）の余白を確保しています。
