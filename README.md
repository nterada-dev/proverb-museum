# Proverb Museum

**生成AIを活用して開発した、英語のことわざを題材としたブラウザゲーム**

Proverb Museum は、英語のことわざを完成させながらゲームを進めるパズルゲームです。

英単語を組み合わせて絵画に隠されたことわざを完成させ、アイテムを集めながら最後の謎に挑戦します。

ChatGPT、Codex、Nano Banana（Gemini）を活用し、企画・仕様策定から画像制作、プログラム実装、AWSインフラ構築、公開まで取り組んだ個人開発プロジェクトです。

## スクリーンショット

### タイトル画面

![タイトル画面](docs/images/screenshot-title.png)

### パズル画面

![パズル画面](docs/images/screenshot-puzzle.png)

### ゲーム画面

![ゲーム画面](docs/images/screenshot-game.png)

## 主な機能

- **ことわざパズル**：単語タイルを配置して英語のことわざを完成させるパズル。
- **アイテムの獲得と利用**：パズルを解いて単語やアイテムを獲得し、ゲーム内の対応する場所で使用。
- **複数のエンディング**：最後のパズルの回答によって変化する複数のエンディング。
- **自動セーブ**：ゲームの進行状況をブラウザの localStorage に保存し、CONTINUEから再開。

## 生成AIを活用した開発

本プロジェクトでは、生成AIの得意分野に応じて複数のツールを使い分け、開発を進めました。

| AIツール | 主な用途 |
|---|---|
| ChatGPT | ゲームの企画、要件・機能仕様の整理、技術選定、設計上の相談 |
| Codex | ソースコードの生成・修正、機能実装、コードの改善 |
| Nano Banana（Gemini） | ゲーム内の画像・ビジュアル素材の生成 |

企画や仕様、設計方針は自分で検討し、AIによるコード生成や画像制作を活用しました。生成された成果物は、動作確認や修正を行いながら改善しています。

ソースコードをすべて自分でゼロから記述したものではなく、AIを開発プロセスに取り入れたプロジェクトです。

### 開発における担当範囲

- ゲームのコンセプト・機能の企画
- ゲーム進行、パズル、アイテム、セーブ機能などの要件・仕様策定
- AIツールの使い分けと実装内容の検討
- 生成されたコードの確認、動作検証、修正・改善
- AWSインフラの設計・構築
- CloudFormationによるAWSリソースのコード管理
- ビルド、デプロイおよび公開環境の動作確認

## 使用技術

| 分類 | 技術 |
|---|---|
| フロントエンド | React |
| プログラミング言語 | TypeScript |
| ビルドツール | Vite |
| パッケージ管理 | npm |
| Infrastructure as Code | AWS CloudFormation |
| ホスティング | Amazon S3 |
| コンテンツ配信 | Amazon CloudFront |
| アクセス制御 | CloudFront Origin Access Control (OAC) |
| ブラウザ内データ保存 | localStorage |

## システム構成

バックエンドやデータベースを使用しない、静的フロントエンドアプリケーションとして構成しています。

ゲームの進行状況はブラウザ内に保存し、AWSではS3とCloudFrontを利用してコンテンツを配信します。

```mermaid
flowchart TD
    User[ユーザー]
    CF[Amazon CloudFront]
    OAC[Origin Access Control]
    S3[非公開 S3バケット]
    Browser[ブラウザ]
    Storage[localStorage]

    User -->|HTTPS| CF
    CF --> OAC
    OAC -->|GetObject| S3
    S3 -->|静的ファイル| CF
    CF -->|HTML / CSS / JavaScript| Browser
    Browser --> Storage
```

### AWSインフラ構成

| リソース | 役割 |
|---|---|
| Amazon S3 | ビルド成果物の保管 |
| Amazon CloudFront | コンテンツ配信 |
| CloudFront OAC | CloudFrontからS3へのアクセス制御 |
| S3 Bucket Policy | CloudFront経由のアクセスのみ許可 |

S3バケットのパブリックアクセスをブロックし、CloudFront OACとバケットポリシーによって、CloudFront経由でのみコンテンツを取得できる構成にしています。

AWSリソースはCloudFormationで管理しています。

## 制約事項

- ゲームの進行状況はブラウザの localStorage に保存されるため、ブラウザや端末間で共有されません。
- バックエンドAPI、データベース、ユーザー認証機能はありません。

## ローカル開発環境

### 必要なツール

- Visual Studio Code
- Docker Desktop
- Visual Studio Code 拡張機能：Dev Containers

### Dev Containerを利用した起動方法

1. Docker Desktopを起動します。
2. VS Codeで本リポジトリのルートフォルダを開きます。
3. コマンドパレット（`Ctrl + Shift + P`）を開きます。
4. `Dev Containers: Reopen in Container` を実行します。
5. コンテナの起動後、VS Codeのターミナルで以下を実行します。

依存パッケージのインストール：

```bash
cd frontend
npm ci
```

開発サーバーの起動：

```bash
npm run dev -- --host 0.0.0.0
```

### ビルド

```bash
npm run build
```

ビルド成果物は `frontend/dist/` に出力されます。

## ディレクトリ構成

```text
.
├── frontend/       # Reactアプリケーション
├── infra/          # AWS CloudFormationテンプレート
├── docs/
│   └── images/     # README用スクリーンショット
├── .codex/         # Codex設定
├── .devcontainer/  # Dev Container設定
└── README.md
```

## 素材クレジット

本ゲームでは、以下のサイトの効果音素材を使用しています。

- [効果音ラボ](https://soundeffect-lab.info/)
- [Springin’ Sound Stock](https://www.springin.org/sound-stock/)

---

**Proverb Museum**  
生成AIを活用した個人開発プロジェクト
