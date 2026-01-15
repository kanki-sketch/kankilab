# Kanki Lab（歓喜ラボ）アリババクラウドデプロイメントガイド

**作成日**: 2026年1月14日  
**対象**: Kanki Lab ウェブサイト  
**著者**: Manus AI

---

## 概要

本ガイドでは、Kanki Lab（歓喜ラボ）のウェブサイトをアリババクラウド（Alibaba Cloud / 阿里云）にデプロイする手順を詳細に説明します。このプロジェクトは、Node.js、Express、React、MySQL（TiDB）を使用したフルスタックアプリケーションです。

---

## システム要件

デプロイに必要なアリババクラウドのサービスと推奨スペックは以下の通りです。

| サービス | 用途 | 推奨スペック |
|---------|------|------------|
| **ECS (Elastic Compute Service)** | アプリケーションサーバー | 2 vCPU, 4GB RAM, Ubuntu 22.04 |
| **RDS for MySQL** | データベース | 2 vCPU, 4GB RAM, MySQL 8.0 |
| **OSS (Object Storage Service)** | 画像・ファイルストレージ | Standard Storage |
| **SLB (Server Load Balancer)** | ロードバランサー（オプション） | 共有型または専有型 |
| **CDN** | コンテンツ配信（オプション） | グローバル加速 |

---

## デプロイ前の準備

### 1. アリババクラウドアカウントの作成

アリババクラウドの公式サイト（[https://www.alibabacloud.com](https://www.alibabacloud.com) または [https://www.aliyun.com](https://www.aliyun.com)）でアカウントを作成します。

### 2. プロジェクトファイルのエクスポート

Manusプラットフォームから、プロジェクトファイルをダウンロードします。

1. Manus管理UIの「Code」パネルを開く
2. 「Download All Files」ボタンをクリック
3. ZIPファイルをローカルに保存し、解凍する

### 3. 環境変数の準備

以下の環境変数をメモしておきます（Manus管理UI → Settings → Secrets から確認可能）。

```bash
# データベース接続
DATABASE_URL=mysql://username:password@host:port/database

# JWT認証
JWT_SECRET=your-jwt-secret

# Stripe決済（本番環境用のキーに置き換える）
STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx

# OAuth（Manus OAuth以外を使用する場合は置き換える）
OAUTH_SERVER_URL=https://your-oauth-server.com
VITE_OAUTH_PORTAL_URL=https://your-oauth-portal.com

# S3互換ストレージ（アリババクラウドOSSに置き換える）
AWS_ACCESS_KEY_ID=your-oss-access-key
AWS_SECRET_ACCESS_KEY=your-oss-secret-key
AWS_REGION=oss-ap-northeast-1
AWS_S3_BUCKET=kankilab-storage
AWS_S3_ENDPOINT=https://oss-ap-northeast-1.aliyuncs.com

# アプリケーション設定
NODE_ENV=production
PORT=3000
VITE_APP_TITLE=歓喜ラボ
VITE_APP_LOGO=/logo.png
```

---

## ステップ1: ECSインスタンスのセットアップ

### 1.1 ECSインスタンスの作成

1. アリババクラウドコンソールにログイン
2. **Elastic Compute Service (ECS)** を選択
3. 「インスタンスの作成」をクリック
4. 以下の設定を選択：
   - **リージョン**: 東京（ap-northeast-1）または最寄りのリージョン
   - **インスタンスタイプ**: ecs.t6-c1m2.large（2 vCPU, 4GB RAM）
   - **イメージ**: Ubuntu 22.04 64bit
   - **ストレージ**: 40GB SSD
   - **ネットワーク**: VPCを作成または既存のVPCを選択
   - **セキュリティグループ**: HTTPSポート443、HTTPポート80、SSHポート22を開放
   - **パブリックIP**: 割り当てる

5. インスタンスを起動し、パブリックIPアドレスをメモする

### 1.2 SSHでインスタンスに接続

```bash
ssh root@<ECS_PUBLIC_IP>
```

### 1.3 必要なソフトウェアのインストール

```bash
# システムアップデート
apt update && apt upgrade -y

# Node.js 22.x のインストール
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs

# pnpmのインストール
npm install -g pnpm

# Gitのインストール
apt install -y git

# Nginxのインストール（リバースプロキシ用）
apt install -y nginx

# Certbot（SSL証明書用）
apt install -y certbot python3-certbot-nginx

# PM2（プロセスマネージャー）
npm install -g pm2
```

---

## ステップ2: RDS for MySQLのセットアップ

### 2.1 RDSインスタンスの作成

1. アリババクラウドコンソールで **ApsaraDB RDS for MySQL** を選択
2. 「インスタンスの作成」をクリック
3. 以下の設定を選択：
   - **リージョン**: ECSと同じリージョン
   - **エンジンバージョン**: MySQL 8.0
   - **インスタンスタイプ**: 2 vCPU, 4GB RAM
   - **ストレージ**: 20GB SSD
   - **ネットワーク**: ECSと同じVPC

4. データベース名、ユーザー名、パスワードを設定
5. ホワイトリストにECSのプライベートIPを追加

### 2.2 データベース接続情報の取得

RDSコンソールから以下の情報を取得します：

```
Host: rm-xxxxx.mysql.rds.aliyuncs.com
Port: 3306
Database: kankilab
Username: kankilab_user
Password: <your-password>
```

`DATABASE_URL` を以下の形式で作成します：

```bash
DATABASE_URL="mysql://kankilab_user:<password>@rm-xxxxx.mysql.rds.aliyuncs.com:3306/kankilab"
```

---

## ステップ3: OSSストレージのセットアップ

### 3.1 OSSバケットの作成

1. アリババクラウドコンソールで **Object Storage Service (OSS)** を選択
2. 「バケットの作成」をクリック
3. 以下の設定を選択：
   - **バケット名**: kankilab-storage
   - **リージョン**: ECSと同じリージョン
   - **ストレージクラス**: Standard
   - **アクセス権限**: Public Read（パブリック読み取り）

### 3.2 AccessKeyの作成

1. コンソール右上のアカウントメニューから「AccessKey管理」を選択
2. 「AccessKeyの作成」をクリック
3. AccessKey IDとAccessKey Secretをメモする

### 3.3 S3互換エンドポイントの設定

アリババクラウドOSSはS3互換APIをサポートしています。以下の環境変数を設定します：

```bash
AWS_ACCESS_KEY_ID=<your-access-key-id>
AWS_SECRET_ACCESS_KEY=<your-access-key-secret>
AWS_REGION=oss-ap-northeast-1
AWS_S3_BUCKET=kankilab-storage
AWS_S3_ENDPOINT=https://oss-ap-northeast-1.aliyuncs.com
```

---

## ステップ4: アプリケーションのデプロイ

### 4.1 プロジェクトファイルのアップロード

ローカルマシンからECSインスタンスにファイルをアップロードします。

```bash
# ローカルマシンで実行
scp -r /path/to/kankilab root@<ECS_PUBLIC_IP>:/var/www/
```

または、Gitリポジトリを使用する場合：

```bash
# ECSインスタンスで実行
cd /var/www
git clone https://github.com/your-username/kankilab.git
cd kankilab
```

### 4.2 環境変数の設定

```bash
cd /var/www/kankilab
nano .env
```

以下の内容を貼り付けます（実際の値に置き換える）：

```bash
NODE_ENV=production
PORT=3000

DATABASE_URL="mysql://kankilab_user:<password>@rm-xxxxx.mysql.rds.aliyuncs.com:3306/kankilab"

JWT_SECRET=<your-jwt-secret>

STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx

AWS_ACCESS_KEY_ID=<your-oss-access-key>
AWS_SECRET_ACCESS_KEY=<your-oss-secret-key>
AWS_REGION=oss-ap-northeast-1
AWS_S3_BUCKET=kankilab-storage
AWS_S3_ENDPOINT=https://oss-ap-northeast-1.aliyuncs.com

VITE_APP_TITLE=歓喜ラボ
VITE_APP_LOGO=/logo.png

# Manus OAuth以外を使用する場合は以下を設定
# OAUTH_SERVER_URL=https://your-oauth-server.com
# VITE_OAUTH_PORTAL_URL=https://your-oauth-portal.com
```

### 4.3 依存関係のインストール

```bash
cd /var/www/kankilab
pnpm install
```

### 4.4 データベースマイグレーション

```bash
pnpm db:push
```

### 4.5 本番ビルド

```bash
pnpm build
```

### 4.6 PM2でアプリケーションを起動

```bash
pm2 start npm --name "kankilab" -- start
pm2 save
pm2 startup
```

アプリケーションが起動していることを確認：

```bash
pm2 status
pm2 logs kankilab
```

---

## ステップ5: Nginxリバースプロキシの設定

### 5.1 Nginx設定ファイルの作成

```bash
nano /etc/nginx/sites-available/kankilab
```

以下の内容を貼り付けます：

```nginx
server {
    listen 80;
    server_name kankilab.com www.kankilab.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Stripe Webhook専用設定（タイムアウトを延長）
    location /api/stripe/webhook {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
        proxy_connect_timeout 60s;
    }
}
```

### 5.2 設定を有効化

```bash
ln -s /etc/nginx/sites-available/kankilab /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

---

## ステップ6: SSL証明書の設定

### 6.1 ドメインのDNS設定

ドメインレジストラ（お名前.comなど）で、以下のDNSレコードを追加します：

```
タイプ: A
ホスト: @
値: <ECS_PUBLIC_IP>

タイプ: A
ホスト: www
値: <ECS_PUBLIC_IP>
```

DNS伝播を待ちます（通常5〜30分）。

### 6.2 Let's Encrypt証明書の取得

```bash
certbot --nginx -d kankilab.com -d www.kankilab.com
```

メールアドレスを入力し、利用規約に同意します。証明書が自動的にインストールされます。

### 6.3 自動更新の設定

```bash
certbot renew --dry-run
```

Certbotは自動的に証明書の更新を行います（90日ごと）。

---

## ステップ7: Stripe Webhookの設定

### 7.1 Stripeダッシュボードでの設定

1. [Stripe Dashboard](https://dashboard.stripe.com) にログイン
2. **Developers → Webhooks** を選択
3. 「Add endpoint」をクリック
4. エンドポイントURL: `https://kankilab.com/api/stripe/webhook`
5. 以下のイベントを選択：
   - `checkout.session.completed`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
6. 「Add endpoint」をクリック
7. Webhook署名シークレット（`whsec_xxxxx`）をコピーし、`.env`ファイルの`STRIPE_WEBHOOK_SECRET`に設定

### 7.2 アプリケーションの再起動

```bash
pm2 restart kankilab
```

---

## ステップ8: 動作確認

### 8.1 ウェブサイトへのアクセス

ブラウザで `https://kankilab.com` にアクセスし、以下を確認します：

- ✅ ホームページが正常に表示される
- ✅ ナビゲーションメニューが機能する
- ✅ スペース一覧が表示される
- ✅ 工房体験ページが表示される
- ✅ ギャラリーページが表示される

### 8.2 予約機能のテスト

1. スペース予約フォームに情報を入力
2. 送信後、オーナーにメール通知が届くことを確認

### 8.3 Stripe決済のテスト

**テストモード**（本番環境でも最初はテストキーを使用）：

1. 工房体験の予約ページで「予約する」をクリック
2. Stripeチェックアウトページが開く
3. テストカード番号 `4242 4242 4242 4242` を使用
4. 有効期限: 任意の未来の日付（例: 12/34）
5. CVC: 任意の3桁（例: 123）
6. 決済完了後、Webhookが正常に動作することを確認

**本番モード**（Stripe KYC完了後）：

1. Stripeダッシュボードで本番キーを取得
2. `.env`ファイルの`STRIPE_SECRET_KEY`と`VITE_STRIPE_PUBLISHABLE_KEY`を本番キーに置き換え
3. アプリケーションを再起動: `pm2 restart kankilab`
4. 99%割引プロモコードを使用してテスト（最低$0.50 USD必要）

---

## ステップ9: パフォーマンス最適化（オプション）

### 9.1 CDNの設定

アリババクラウドCDNを使用して、静的コンテンツの配信を高速化します。

1. **CDN** サービスを選択
2. ドメイン `kankilab.com` を追加
3. オリジンサーバー: ECSのパブリックIP
4. キャッシュルールを設定（画像、CSS、JSファイルなど）

### 9.2 ロードバランサーの設定（高可用性）

複数のECSインスタンスを使用する場合、Server Load Balancer（SLB）を設定します。

1. **SLB** サービスを選択
2. ロードバランサーを作成
3. バックエンドサーバーとして複数のECSインスタンスを追加
4. ヘルスチェックを設定

---

## トラブルシューティング

### 問題1: アプリケーションが起動しない

**原因**: 環境変数が正しく設定されていない

**解決策**:
```bash
cd /var/www/kankilab
cat .env  # 環境変数を確認
pm2 logs kankilab  # エラーログを確認
```

### 問題2: データベース接続エラー

**原因**: RDSのホワイトリストにECSのIPが追加されていない

**解決策**:
1. RDSコンソールで「ホワイトリスト設定」を開く
2. ECSのプライベートIPを追加
3. アプリケーションを再起動

### 問題3: 画像アップロードが失敗する

**原因**: OSSのAccessKeyが正しくない、またはバケットのアクセス権限が不足

**解決策**:
1. `.env`ファイルの`AWS_ACCESS_KEY_ID`と`AWS_SECRET_ACCESS_KEY`を確認
2. OSSバケットのアクセス権限を「Public Read」に設定
3. アプリケーションを再起動

### 問題4: Stripe Webhookが動作しない

**原因**: Webhook署名シークレットが正しくない、またはエンドポイントURLが間違っている

**解決策**:
1. Stripeダッシュボードで署名シークレットを確認
2. `.env`ファイルの`STRIPE_WEBHOOK_SECRET`を更新
3. エンドポイントURL `https://kankilab.com/api/stripe/webhook` が正しいことを確認
4. Stripeダッシュボードの「Webhooks」で配信ログを確認

---

## セキュリティのベストプラクティス

### 1. ファイアウォールの設定

```bash
# UFWのインストールと設定
apt install -y ufw
ufw allow 22/tcp   # SSH
ufw allow 80/tcp   # HTTP
ufw allow 443/tcp  # HTTPS
ufw enable
```

### 2. SSH鍵認証の設定

パスワード認証を無効化し、SSH鍵認証のみを許可します。

```bash
nano /etc/ssh/sshd_config
```

以下の行を変更：

```
PasswordAuthentication no
PubkeyAuthentication yes
```

SSHサービスを再起動：

```bash
systemctl restart sshd
```

### 3. 定期的なバックアップ

RDSの自動バックアップを有効化し、OSSバケットのバージョニングを設定します。

### 4. アプリケーションログの監視

```bash
pm2 logs kankilab --lines 100
```

異常なアクセスやエラーを定期的に確認します。

---

## メンテナンスとアップデート

### アプリケーションの更新

```bash
cd /var/www/kankilab
git pull origin main  # Gitを使用している場合
pnpm install
pnpm build
pm2 restart kankilab
```

### データベースマイグレーション

```bash
pnpm db:push
```

### PM2プロセスの確認

```bash
pm2 status
pm2 monit
```

---

## まとめ

本ガイドに従うことで、Kanki Lab（歓喜ラボ）のウェブサイトをアリババクラウドに正常にデプロイできます。デプロイ後は、定期的なメンテナンスとセキュリティアップデートを実施し、安定したサービス提供を維持してください。

ご不明な点がございましたら、アリババクラウドの公式ドキュメント（[https://www.alibabacloud.com/help](https://www.alibabacloud.com/help)）をご参照ください。

---

**注意事項**:

- 本ガイドは2026年1月時点の情報に基づいています。アリババクラウドのサービス仕様は変更される可能性があります。
- 本番環境では、必ずStripeの本番キーを使用し、テストキーは使用しないでください。
- データベースの認証情報やAPIキーは厳重に管理し、公開リポジトリにコミットしないでください。
- 定期的なセキュリティアップデートとバックアップを実施してください。

---

**著者**: Manus AI  
**プロジェクト**: Kanki Lab（歓喜ラボ）  
**バージョン**: 1.0  
**最終更新**: 2026年1月14日
