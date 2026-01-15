# Kanki Lab をアリババクラウドにデプロイするガイド

## 概要

このガイドでは、Kanki Lab（歓喜ラボ）をアリババクラウド（Alibaba Cloud）上にデプロイする手順を詳しく説明します。Node.js + Express + React + MySQL/TiDBのフルスタックアプリケーションをECS（Elastic Compute Service）、RDS（Relational Database Service）、SLB（Server Load Balancer）、CDN（Content Delivery Network）を使用して本番環境に展開します。

---

## 前提条件

デプロイを開始する前に、以下の準備が完了していることを確認してください：

- **アリババクラウドアカウント**: 有効なアリババクラウドアカウントと支払い方法の登録
- **プロジェクトの準備**: Kanki Labプロジェクトがローカルで正常に動作していること
- **ドメイン**: `kankilab.com`のドメイン所有権確認（既に所有している場合）
- **SSL証明書**: Let's Encryptまたはアリババクラウド証明書サービスで取得可能
- **環境変数**: 本番環境用の環境変数ファイル（`.env.production`）の準備

---

## ステップ1：アリババクラウドコンソールのセットアップ

### 1.1 アリババクラウドアカウントにログイン

1. [アリババクラウドコンソール](https://console.aliyun.com)にアクセス
2. アカウント認証情報でログイン
3. リージョンを選択（推奨：**アジア太平洋 東京**または**シンガポール**）

### 1.2 VPC（仮想プライベートクラウド）の作成

VPCはアプリケーションが実行される隔離されたネットワーク環境です。

1. **VPC コンソール**に移動
2. **VPCを作成**をクリック
3. 以下の設定を入力：
   - **VPC名**: `kankilab-vpc`
   - **IPv4 CIDR ブロック**: `10.0.0.0/16`
   - **説明**: Kanki Lab production environment

4. **VSwitch（仮想スイッチ）を作成**：
   - **VSwitch名**: `kankilab-vswitch`
   - **ゾーン**: 選択したリージョン内のゾーンを選択
   - **IPv4 CIDR ブロック**: `10.0.1.0/24`

5. **作成**をクリック

### 1.3 セキュリティグループの設定

セキュリティグループはファイアウォール機能を提供します。

1. **セキュリティグループ**に移動
2. **セキュリティグループを作成**をクリック
3. 以下のインバウンドルールを追加：

| プロトコル | ポート | ソース | 説明 |
|-----------|--------|--------|------|
| HTTP | 80 | 0.0.0.0/0 | Webトラフィック |
| HTTPS | 443 | 0.0.0.0/0 | セキュアWebトラフィック |
| SSH | 22 | 管理者IP | サーバー管理用 |
| TCP | 3000 | 10.0.0.0/16 | Node.jsアプリケーション（内部） |
| TCP | 3306 | 10.0.0.0/16 | MySQLデータベース（内部） |

---

## ステップ2：RDS（データベース）のセットアップ

### 2.1 RDSインスタンスの作成

1. **RDS コンソール**に移動
2. **RDSインスタンスを作成**をクリック
3. 以下の設定を入力：
   - **エンジン**: MySQL 8.0 または TiDB
   - **インスタンスクラス**: `mysql.n2.small.1` (本番環境向け)
   - **ストレージ**: 100GB（必要に応じて調整）
   - **VPC**: 上記で作成した`kankilab-vpc`を選択
   - **VSwitch**: `kankilab-vswitch`を選択
   - **セキュリティグループ**: 上記で作成したセキュリティグループを選択

4. **アカウント設定**：
   - **マスターユーザー名**: `kankilab_admin`
   - **パスワード**: 強力なパスワードを設定（大文字・小文字・数字・記号を含む）

5. **作成**をクリック

### 2.2 RDSインスタンスの初期化

インスタンスが起動したら：

1. RDSコンソールで**エンドポイント**を確認（例：`kankilab-db.c6bnr1.rds.aliyuncs.com`）
2. **ホワイトリスト設定**で、ECSインスタンスのIPアドレスを許可
3. MySQLクライアントで接続：
   ```bash
   mysql -h kankilab-db.c6bnr1.rds.aliyuncs.com -u kankilab_admin -p
   ```

4. データベースとユーザーを作成：
   ```sql
   CREATE DATABASE kankilab CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'kankilab_user'@'%' IDENTIFIED BY 'strong_password';
   GRANT ALL PRIVILEGES ON kankilab.* TO 'kankilab_user'@'%';
   FLUSH PRIVILEGES;
   ```

---

## ステップ3：ECS（コンピュートインスタンス）のセットアップ

### 3.1 ECSインスタンスの作成

1. **ECS コンソール**に移動
2. **インスタンスを作成**をクリック
3. 以下の設定を入力：
   - **イメージ**: Ubuntu 22.04 LTS
   - **インスタンスタイプ**: `ecs.t6.large` (本番環境向け)
   - **ネットワーク**: 上記で作成した`kankilab-vpc`と`kankilab-vswitch`を選択
   - **セキュリティグループ**: 上記で作成したセキュリティグループを選択
   - **パブリックIP**: **自動割り当て**を有効化

4. **ストレージ**：
   - **システムディスク**: 50GB（SSD推奨）

5. **作成**をクリック

### 3.2 ECSインスタンスへの接続

1. ECSコンソールでインスタンスの**パブリックIP**を確認
2. SSHで接続：
   ```bash
   ssh -i your_key.pem ubuntu@your_public_ip
   ```

### 3.3 環境のセットアップ

ECSインスタンスにログイン後、以下のコマンドを実行：

```bash
# システムパッケージの更新
sudo apt-get update && sudo apt-get upgrade -y

# Node.jsのインストール（v22推奨）
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# pnpmのインストール
sudo npm install -g pnpm

# Gitのインストール
sudo apt-get install -y git

# Nginxのインストール（リバースプロキシ用）
sudo apt-get install -y nginx

# SSL証明書用のCertbotをインストール
sudo apt-get install -y certbot python3-certbot-nginx
```

### 3.4 アプリケーションのデプロイ

```bash
# ホームディレクトリに移動
cd ~

# プロジェクトをクローン（GitHubリポジトリを使用）
git clone https://github.com/your-username/kankilab.git
cd kankilab

# 依存関係をインストール
pnpm install

# 本番環境用の環境変数ファイルを作成
cat > .env.production << 'EOF'
NODE_ENV=production
DATABASE_URL=mysql://kankilab_user:strong_password@kankilab-db.c6bnr1.rds.aliyuncs.com:3306/kankilab
JWT_SECRET=your_jwt_secret_key_here
VITE_APP_ID=your_manus_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://login.manus.im
OWNER_OPEN_ID=your_owner_open_id
OWNER_NAME=Your Name
STRIPE_SECRET_KEY=sk_live_your_stripe_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_publishable_key
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_forge_api_key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=your_frontend_forge_api_key
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID=your_website_id
VITE_APP_TITLE=歓喜ラボ
VITE_APP_LOGO=/logo.png
EOF

# データベースマイグレーション
pnpm db:push

# 本番ビルド
pnpm build

# アプリケーションの起動テスト
NODE_ENV=production node dist/index.js
```

---

## ステップ4：Nginxの設定（リバースプロキシ）

Nginxをリバースプロキシとして設定し、HTTPリクエストをNode.jsアプリケーションに転送します。

### 4.1 Nginxの設定ファイルを編集

```bash
sudo nano /etc/nginx/sites-available/kankilab
```

以下の内容を入力：

```nginx
upstream kankilab_backend {
    server 127.0.0.1:3000;
}

server {
    listen 80;
    server_name kankilab.com www.kankilab.com;

    # HTTPからHTTPSへのリダイレクト
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name kankilab.com www.kankilab.com;

    # SSL証明書（Let's Encryptで取得）
    ssl_certificate /etc/letsencrypt/live/kankilab.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/kankilab.com/privkey.pem;

    # SSL設定
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # セキュリティヘッダー
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;

    # ログ
    access_log /var/log/nginx/kankilab_access.log;
    error_log /var/log/nginx/kankilab_error.log;

    # リバースプロキシ設定
    location / {
        proxy_pass http://kankilab_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        # タイムアウト設定
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # 静的ファイルのキャッシング
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

### 4.2 Nginxの設定を有効化

```bash
# シンボリックリンクを作成
sudo ln -s /etc/nginx/sites-available/kankilab /etc/nginx/sites-enabled/

# Nginxの設定をテスト
sudo nginx -t

# Nginxを再起動
sudo systemctl restart nginx
```

---

## ステップ5：SSL証明書の取得（Let's Encrypt）

### 5.1 ドメインのDNS設定

1. ドメインレジストラ（例：Route 53、Alibaba Cloud DNS）でDNS設定を更新
2. `kankilab.com`をECSインスタンスのパブリックIPにポイント：
   ```
   A レコード: kankilab.com → your_ecsinstance_public_ip
   A レコード: www.kankilab.com → your_ecsinstance_public_ip
   ```

### 5.2 Let's Encryptで証明書を取得

```bash
# Certbotで証明書を取得
sudo certbot certonly --nginx -d kankilab.com -d www.kankilab.com

# 自動更新を有効化
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

---

## ステップ6：アプリケーションの自動起動設定

### 6.1 Systemdサービスファイルを作成

```bash
sudo nano /etc/systemd/system/kankilab.service
```

以下の内容を入力：

```ini
[Unit]
Description=Kanki Lab Application
After=network.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/home/ubuntu/kankilab
ExecStart=/usr/bin/node /home/ubuntu/kankilab/dist/index.js
Restart=always
RestartSec=10
StandardOutput=journal
StandardError=journal
Environment="NODE_ENV=production"

[Install]
WantedBy=multi-user.target
```

### 6.2 サービスを有効化

```bash
# サービスを有効化
sudo systemctl enable kankilab

# サービスを開始
sudo systemctl start kankilab

# ステータスを確認
sudo systemctl status kankilab
```

---

## ステップ7：SLB（ロードバランサー）とCDNの設定（オプション）

### 7.1 SLBの設定（複数ECSインスタンスの場合）

大規模なトラフィックに対応する場合、複数のECSインスタンスをSLBで負荷分散できます。

1. **SLB コンソール**に移動
2. **ロードバランサーを作成**をクリック
3. 以下の設定を入力：
   - **リージョン**: ECSと同じリージョンを選択
   - **ネットワークタイプ**: VPC
   - **プロトコル**: HTTP/HTTPS
   - **ポート**: 80/443

4. バックエンドサーバーとしてECSインスタンスを追加

### 7.2 CDNの設定（静的コンテンツの配信）

1. **CDN コンソール**に移動
2. **CDNドメインを追加**をクリック
3. 以下の設定を入力：
   - **ドメイン名**: `kankilab.com`
   - **オリジン**: ECSインスタンスのIPアドレス
   - **オリジンタイプ**: IP

4. CDNの設定を完了

---

## ステップ8：監視とログ管理

### 8.1 CloudMonitorの設定

1. **CloudMonitor コンソール**に移動
2. **アラームルールを作成**をクリック
3. 以下のメトリクスを監視：
   - **CPU使用率**: 80%以上でアラート
   - **メモリ使用率**: 85%以上でアラート
   - **ネットワーク帯域幅**: 制限値の90%でアラート

### 8.2 ログの確認

```bash
# Nginxアクセスログ
sudo tail -f /var/log/nginx/kankilab_access.log

# Nginxエラーログ
sudo tail -f /var/log/nginx/kankilab_error.log

# アプリケーションログ
sudo journalctl -u kankilab -f
```

---

## ステップ9：本番環境の検証

### 9.1 ヘルスチェック

```bash
# HTTPSでアクセス可能か確認
curl -I https://kankilab.com

# レスポンスコード200が返ることを確認
```

### 9.2 データベース接続確認

```bash
# ECSインスタンスからRDSに接続
mysql -h kankilab-db.c6bnr1.rds.aliyuncs.com -u kankilab_user -p

# テーブルが存在することを確認
USE kankilab;
SHOW TABLES;
```

### 9.3 Stripeの本番キー設定

1. [Stripeダッシュボード](https://dashboard.stripe.com)にログイン
2. **本番キー**をコピー
3. ECSインスタンスの`.env.production`ファイルを更新：
   ```bash
   STRIPE_SECRET_KEY=sk_live_your_production_key
   STRIPE_WEBHOOK_SECRET=whsec_your_production_webhook_secret
   VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_production_publishable_key
   ```

4. アプリケーションを再起動：
   ```bash
   sudo systemctl restart kankilab
   ```

---

## トラブルシューティング

### アプリケーションが起動しない

```bash
# ログを確認
sudo journalctl -u kankilab -n 50

# 環境変数を確認
env | grep NODE_ENV
```

### データベース接続エラー

```bash
# RDSエンドポイントが正しいか確認
mysql -h kankilab-db.c6bnr1.rds.aliyuncs.com -u kankilab_user -p

# ホワイトリストにECSのIPが登録されているか確認
```

### SSL証明書エラー

```bash
# 証明書の有効期限を確認
sudo certbot certificates

# 手動で更新
sudo certbot renew --force-renewal
```

---

## セキュリティベストプラクティス

1. **定期的なバックアップ**: RDSの自動バックアップを有効化
2. **ファイアウォール**: セキュリティグループで必要なポートのみ開放
3. **SSH鍵の管理**: 強力なSSH鍵を使用し、パスワード認証を無効化
4. **環境変数の管理**: 本番環境の機密情報を`.env`ファイルに保存し、GitHubにコミットしない
5. **定期的なセキュリティアップデート**: OSとアプリケーションのセキュリティパッチを適用

---

## 参考資料

- [Alibaba Cloud ECS ドキュメント](https://www.alibabacloud.com/help/en/ecs)
- [Alibaba Cloud RDS ドキュメント](https://www.alibabacloud.com/help/en/rds)
- [Nginx ドキュメント](https://nginx.org/en/docs/)
- [Let's Encrypt](https://letsencrypt.org/)
- [Node.js 本番環境ガイド](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)

---

**最終更新**: 2026年1月14日  
**作成者**: Manus AI
