# Kanki Lab を GitHub にプッシュする手順

## 概要

このガイドでは、Kanki Labプロジェクトをローカル環境からGitHubにプッシュする手順を詳しく説明します。GitHubはソースコード管理プラットフォームで、バージョン管理、チーム協力、本番環境へのデプロイに不可欠です。

---

## 前提条件

デプロイを開始する前に、以下の準備が完了していることを確認してください：

- **GitHubアカウント**: [GitHub](https://github.com)で無料アカウントを作成
- **Git**: ローカル環境にGitがインストール済み
- **SSH鍵**: GitHubとの通信用SSH鍵を生成済み（または後述の手順で生成）

---

## ステップ1：GitHubアカウントの準備

### 1.1 GitHubアカウントの作成

1. [GitHub公式サイト](https://github.com)にアクセス
2. **Sign up**をクリック
3. メールアドレス、パスワード、ユーザー名を入力
4. メール認証を完了

### 1.2 プロフィール設定

1. GitHubにログイン
2. 右上のプロフィールアイコン → **Settings**をクリック
3. 以下の情報を入力：
   - **Name**: 本名またはプロジェクト名
   - **Bio**: 簡単な自己紹介
   - **Company**: 会社名（オプション）
   - **Location**: 所在地（オプション）

---

## ステップ2：SSH鍵の生成と登録

SSH鍵を使用することで、毎回パスワード入力なしでGitHubと通信できます。

### 2.1 SSH鍵を生成

ローカル環境で以下のコマンドを実行：

```bash
# SSH鍵を生成（メールアドレスは自分のものに置き換え）
ssh-keygen -t ed25519 -C "your_email@example.com"

# または、古いシステムの場合
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
```

実行すると以下のプロンプトが表示されます：

```
Generating public/private ed25519 key pair.
Enter file in which to save the key (/home/ubuntu/.ssh/id_ed25519): 
```

**Enterキー**を押してデフォルトの場所に保存します。次に、パスフレーズ（オプション）を入力：

```
Enter passphrase (empty for no passphrase): 
Enter same passphrase again: 
```

パスフレーズを設定することで、SSH鍵をさらに保護できます。

### 2.2 SSH鍵をGitHubに登録

生成した公開鍵をGitHubに登録します：

```bash
# 公開鍵の内容をコピー
cat ~/.ssh/id_ed25519.pub
```

出力された内容（`ssh-ed25519 AAAA...`で始まる長い文字列）をコピーします。

次に、GitHubで以下の手順を実行：

1. GitHubにログイン
2. 右上のプロフィールアイコン → **Settings**をクリック
3. 左側メニューから**SSH and GPG keys**をクリック
4. **New SSH key**をクリック
5. 以下の情報を入力：
   - **Title**: `Kanki Lab Deploy Key`（任意の名前）
   - **Key type**: Authentication Key
   - **Key**: 上記でコピーした公開鍵の内容をペースト
6. **Add SSH key**をクリック

### 2.3 SSH接続をテスト

```bash
# GitHubとのSSH接続をテスト
ssh -T git@github.com

# 以下のメッセージが表示されれば成功
# Hi your_username! You've successfully authenticated, but GitHub does not provide shell access.
```

---

## ステップ3：GitHubでリポジトリを作成

### 3.1 新しいリポジトリを作成

1. GitHubにログイン
2. 右上の**+**アイコン → **New repository**をクリック
3. 以下の情報を入力：

| 項目 | 値 |
|------|-----|
| **Repository name** | `kankilab` |
| **Description** | `Kanki Lab - Art & Technology Curation Platform` |
| **Visibility** | Public（または Private） |
| **Initialize this repository with** | チェックなし（ローカルから初期化するため） |

4. **Create repository**をクリック

### 3.2 リポジトリのURLを確認

リポジトリ作成後、以下のURLが表示されます：

```
git@github.com:your_username/kankilab.git
```

このURLは後の手順で使用します。

---

## ステップ4：ローカル環境でGitを初期化

### 4.1 Gitの初期設定

初回のみ、ローカル環境でGitの設定を行います：

```bash
# ユーザー名を設定（GitHubのユーザー名）
git config --global user.name "Your Name"

# メールアドレスを設定（GitHubに登録したメールアドレス）
git config --global user.email "your_email@example.com"

# 設定を確認
git config --global --list
```

### 4.2 プロジェクトディレクトリでGitを初期化

```bash
# プロジェクトディレクトリに移動
cd /home/ubuntu/kankilab

# Gitリポジトリを初期化
git init

# 現在のステータスを確認
git status
```

---

## ステップ5：.gitignoreファイルの作成

`.gitignore`ファイルは、GitHubにプッシュしたくないファイルを指定します。機密情報や不要なファイルをGitHubにアップロードしないようにします。

### 5.1 .gitignoreファイルを作成

```bash
# プロジェクトディレクトリで以下のコマンドを実行
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
pnpm-lock.yaml
yarn.lock
package-lock.json

# Environment variables
.env
.env.local
.env.*.local
.env.production

# Build output
dist/
build/
.next/
out/

# IDE
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Database
*.db
*.sqlite
*.sqlite3

# OS
Thumbs.db
.DS_Store

# Temporary files
tmp/
temp/
*.tmp

# Testing
coverage/
.nyc_output/

# Misc
.cache/
dist-ssr/
EOF
```

### 5.2 .gitignoreが正しく機能しているか確認

```bash
# .gitignoreの内容を確認
cat .gitignore

# Gitが無視するファイルを確認
git check-ignore -v node_modules/
```

---

## ステップ6：ファイルをステージングしてコミット

### 6.1 すべてのファイルをステージング

```bash
# すべてのファイルをステージング
git add .

# ステージングされたファイルを確認
git status
```

出力例：

```
On branch master

No commits yet

Changes to be committed:
  new file:   package.json
  new file:   client/src/App.tsx
  new file:   server/routers.ts
  ...
```

### 6.2 初回コミットを作成

```bash
# コミットメッセージと共にコミット
git commit -m "Initial commit: Kanki Lab project setup

- Add React frontend with multi-language support (Japanese/English/Chinese)
- Add Express backend with tRPC API
- Add MySQL database schema with user, space, workshop, gallery, reservation tables
- Add authentication with Manus OAuth
- Add Stripe payment integration
- Add availability calendar system
- Add AI image generation for artwork concepts
- Add owner notification system
- Add responsive design with Tailwind CSS"
```

コミットメッセージのベストプラクティス：

- **1行目**: 簡潔なタイトル（50文字以内）
- **空行**: 1行空ける
- **詳細**: 変更内容を詳しく説明（複数行可）

### 6.3 コミット履歴を確認

```bash
# コミット履歴を表示
git log --oneline

# 詳細なコミット情報を表示
git log
```

---

## ステップ7：リモートリポジトリを追加

### 7.1 リモートリポジトリを追加

```bash
# GitHubのリポジトリをリモートとして追加
git remote add origin git@github.com:your_username/kankilab.git

# リモートリポジトリを確認
git remote -v
```

出力例：

```
origin  git@github.com:your_username/kankilab.git (fetch)
origin  git@github.com:your_username/kankilab.git (push)
```

---

## ステップ8：ブランチの設定とプッシュ

### 8.1 メインブランチの名前を確認

```bash
# 現在のブランチを確認
git branch

# ブランチの詳細情報を表示
git branch -v
```

GitHubのデフォルトブランチは`main`です。ローカルで`master`という名前の場合、以下のコマンドで`main`に変更できます：

```bash
# ブランチを main に変更
git branch -M main
```

### 8.2 初回プッシュ

```bash
# ローカルの main ブランチをリモートの main にプッシュ
git push -u origin main

# -u フラグは、今後 git push だけで main にプッシュするよう設定
```

初回プッシュ時に以下のメッセージが表示される場合があります：

```
The authenticity of host 'github.com' can't be established.
ECDSA key fingerprint is SHA256:...
Are you sure you want to continue connecting (yes/no)?
```

**yes**と入力してEnterキーを押します。

### 8.3 プッシュが成功したか確認

```bash
# プッシュ後のステータスを確認
git status

# 出力例：
# On branch main
# Your branch is up to date with 'origin/main'.
```

GitHubのリポジトリページをリロードして、ファイルがアップロードされたか確認します。

---

## ステップ9：今後の更新をプッシュ

プロジェクトに変更を加えた場合、以下の手順で更新をプッシュします：

### 9.1 変更をステージング

```bash
# 特定のファイルをステージング
git add client/src/pages/Home.tsx

# または、すべての変更をステージング
git add .
```

### 9.2 変更をコミット

```bash
# コミットメッセージと共にコミット
git commit -m "Update homepage description text"
```

### 9.3 変更をプッシュ

```bash
# リモートリポジトリにプッシュ
git push
```

---

## ステップ10：ブランチを使用した開発フロー（推奨）

本番環境への安全なデプロイのため、以下のブランチ戦略を推奨します：

### 10.1 ブランチの種類

| ブランチ | 用途 | 説明 |
|---------|------|------|
| `main` | 本番環境 | 安定版のみ。本番環境にデプロイされるコード |
| `develop` | 開発環境 | 開発中のコード。複数の機能ブランチをマージ |
| `feature/*` | 機能開発 | 新機能の開発用。例：`feature/user-dashboard` |
| `bugfix/*` | バグ修正 | バグ修正用。例：`bugfix/login-error` |
| `hotfix/*` | 緊急修正 | 本番環境の緊急修正用。例：`hotfix/payment-issue` |

### 10.2 機能ブランチの作成と開発

```bash
# develop ブランチから新しい機能ブランチを作成
git checkout -b feature/add-artist-profiles develop

# 機能を開発してコミット
git add .
git commit -m "Add artist profile management system"

# 機能ブランチをプッシュ
git push -u origin feature/add-artist-profiles
```

### 10.3 プルリクエスト（Pull Request）の作成

GitHubで機能ブランチをプッシュすると、**Compare & pull request**ボタンが表示されます。

1. **Compare & pull request**をクリック
2. 以下の情報を入力：
   - **Title**: `Add artist profile management system`
   - **Description**: 変更内容の詳細説明
   - **Reviewers**: レビュアーを指定（チーム開発の場合）

3. **Create pull request**をクリック

### 10.4 マージ

レビュー完了後、**Merge pull request**をクリックして`develop`ブランチにマージします。

```bash
# ローカルで develop ブランチを更新
git checkout develop
git pull origin develop

# feature ブランチを削除
git branch -d feature/add-artist-profiles
git push origin --delete feature/add-artist-profiles
```

---

## トラブルシューティング

### SSH接続エラー

**エラー**: `Permission denied (publickey).`

**解決方法**：

```bash
# SSH鍵が正しく登録されているか確認
ssh -vT git@github.com

# SSH鍵のパーミッションを確認
ls -la ~/.ssh/

# パーミッションを修正（必要な場合）
chmod 600 ~/.ssh/id_ed25519
chmod 644 ~/.ssh/id_ed25519.pub
```

### プッシュ時の認証エラー

**エラー**: `fatal: could not read Username for 'https://github.com': No such file or directory`

**解決方法**：

HTTPSの代わりにSSHを使用していることを確認：

```bash
# リモートURLを確認
git remote -v

# HTTPSの場合、SSHに変更
git remote set-url origin git@github.com:your_username/kankilab.git
```

### ファイルが大きすぎるエラー

**エラー**: `error: File is too large (100 MB > 100 MB)`

**解決方法**：

大きなファイルはGit LFSを使用します：

```bash
# Git LFSをインストール
git lfs install

# 大きなファイルをLFSで追跡
git lfs track "*.mp4"
git lfs track "*.psd"

# .gitattributes ファイルをコミット
git add .gitattributes
git commit -m "Add Git LFS tracking"
```

---

## セキュリティベストプラクティス

1. **機密情報をコミットしない**: `.env`ファイル、API鍵、パスワードは`.gitignore`に追加
2. **SSH鍵を保護**: SSH鍵のパーミッションを600に設定し、パスフレーズを設定
3. **定期的にパスワードを変更**: GitHubアカウントのパスワードを定期的に更新
4. **2要素認証を有効化**: GitHubの**Settings → Security**で2要素認証を有効化
5. **コミットメッセージを明確に**: 変更内容を詳しく記述し、レビューを容易にする

---

## 参考資料

- [GitHub 公式ドキュメント](https://docs.github.com)
- [Git 公式ドキュメント](https://git-scm.com/doc)
- [GitHub SSH キーの設定](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
- [GitHub ブランチ戦略](https://guides.github.com/introduction/flow/)

---

**最終更新**: 2026年1月14日  
**作成者**: Manus AI
