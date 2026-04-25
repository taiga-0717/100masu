# 100マス計算

足し算・かけ算の100マス計算を自動生成・印刷できるNext.jsアプリ。

## 機能

- 足し算 / かけ算の切り替え
- ボタン1つで問題をランダム生成（0〜9のシャッフル）
- 答えの表示・非表示トグル
- 印刷対応（答えを隠した状態で印刷推奨）

## ローカルで動かす

```bash
npm install
npm run dev
```

→ http://localhost:3000 を開く

## GitHub にプッシュ

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/あなたのユーザー名/hyakumasu.git
git push -u origin main
```

## Vercel にデプロイ

### 方法1: Vercel CLI

```bash
npm i -g vercel
vercel
```

### 方法2: Vercel ダッシュボード（おすすめ）

1. https://vercel.com にログイン
2. "Add New Project" をクリック
3. GitHubのリポジトリを選択
4. "Deploy" をクリック

→ 自動でビルド＆デプロイ完了。以後はmainへのpushで自動デプロイされます。

## 技術スタック

- Next.js 14 (App Router)
- TypeScript
- CSS Modules
