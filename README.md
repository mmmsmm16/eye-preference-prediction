# 視線追跡に基づくユーザー嗜好予測アプリケーション (開発者向けドキュメント)

## 1. プロジェクト概要 (Overview)

このプロジェクトは、ユーザーの視線データに基づいて嗜好をリアルタイムで予測するデスクトップアプリケーションです。開発者は、このリポジトリをベースに、新しい機械学習モデルの統合、UIのカスタマイズ、データ処理ロジックの拡張などを行うことができます。

プロジェクトは以下の3つの主要コンポーネントで構成されています。
- **`app`**: UIを提供するElectron + React製のフロントエンド
- **`model`**: 嗜好予測を行うPython製の機械学習APIサーバー
- **`eye_tracker`**: 視線データをリアルタイムで配信するWebSocketサーバー

## 2. システムアーキテクチャ (System Architecture)

全てのコンポーネントはDockerコンテナとして実行され、`docker-compose`によって管理されます。

```
+-------------------------------------------------------------+
|                        開発者ホストマシン                        |
|                                                             |
| +-----------------+     +-----------------+     +-----------+ |
| | eye_tracker     |     | Docker          |     | ソースコード  | |
| | (WebSocketサーバー)| --> | コンテナ群        | <-->| (マウント)  | |
| | ws://localhost  |     |                 |     |           | |
| +-----------------+     | +---------------+ |     +-----------+ |
|                         | | app (Frontend)| |                 |
|                         | | Electron/React| |                 |
|                         | +-------+-------+ |                 |
|                         |         |         |                 |
|                         |         v         |                 |
|                         | +-------+-------+ |                 |
|                         | | model (Backend)| |                 |
|                         | | FastAPI/PyTorch| |                 |
|                         | +---------------+ |                 |
+-------------------------------------------------------------+
```
- **通信フロー**:
  1. `eye_tracker`がホストマシンでWebSocketサーバーを起動します。
  2. `app`コンテナは`host.docker.internal`経由で`eye_tracker`に接続し、視線データをJSON形式で受信します。
  3. `app`コンテナは収集した視線データを整形し、`model`コンテナのREST API (`/predict`) にHTTP POSTリクエストを送信します。
  4. `model`コンテナは予測結果をJSON形式で`app`コンテナに返却します。

## 3. 技術スタック (Technology Stack)

| 区分 | 技術 |
| :--- | :--- |
| フロントエンド | `Electron`, `React`, `Webpack`, `Babel`, `Material-UI` |
| バックエンド(モデル) | `Python`, `FastAPI`, `PyTorch`, `Scikit-learn`, `Uvicorn` |
| 視線追跡 | `Python`, `WebSocket` |
| インフラ | `Docker`, `Docker Compose` |

## 4. 環境構築と実行 (Setup and Execution)

### 事前要件
- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/)
- (NVIDIA GPUを利用する場合) [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

### アプリケーションの実行
1. このリポジトリをローカルマシンにクローンします。
2. リポジトリのルートディレクトリで以下のコマンドを実行します。
   ```bash
   docker-compose up --build
   ```
   初回ビルドには数分かかる場合があります。ビルドが完了すると、Electronアプリケーションのウィンドウが表示されます。

## 5. 開発ワークフロー (Development Workflow)

ソースコードは各コンテナにボリュームマウントされているため、コードの変更はコンテナの再起動なしで（一部を除き）反映されます。

- **フロントエンド開発**:
  - `app/`ディレクトリ内のソースコードを変更すると、Webpackのホットリロード機能によりアプリケーションに即座に反映されます。
  - `package.json`の依存関係を変更した場合は、`app`サービスを再ビルドする必要があります。
    ```bash
    docker-compose up --build app
    ```

- **バックエンド開発**:
  - `model/`ディレクトリ内のソースコードを変更した場合、FastAPIサーバーの自動リロード機能により変更が反映されます。
  - `requirements.txt`を変更した場合は、`model`サービスを再ビルドする必要があります。
    ```bash
    docker-compose up --build model
    ```

- **テストの実行**:
  - `model`サービスのユニットテストは、以下のコマンドで実行できます。
    ```bash
    docker-compose exec model pytest
    ```

## 6. 環境変数と設定 (Environment Variables and Configuration)

主要な設定は`docker-compose.yml`内の環境変数で行います。

- **`app`サービス**:
  - `MODEL_API_URL`: 接続先の機械学習APIのURL。デフォルトは`http://model:8000`。
  - `EYE_TRACKER_URL`: 接続先の視線追跡WebSocketサーバーのURL。デフォルトは`ws://host.docker.internal:8765`。

- **`model`サービス**:
  - `MODEL_PATH`: 学習済みモデル (`.pth`ファイルなど) を格納するディレクトリのパス。コンテナ内の`/app/models`にマウントされています。
  - `CUDA_VISIBLE_DEVICES`: 使用するNVIDIA GPUのID。`0`は1台目のGPUを指します。

## 7. コンポーネント詳細 (Component Details)

### `model` (機械学習API)

#### API仕様
- **`GET /health`**
  - **説明**: APIサーバーのヘルスチェック用エンドポイント。
  - **レスポンス (200 OK)**:
    ```json
    {
      "status": "healthy",
      "gpu_available": true,
      "models_loaded": true,
      "available_models": [
        { "name": "lstm_method1", "type": "lstm", "method": "method1" }
      ]
    }
    ```
- **`POST /predict`**
  - **説明**: 視線データシーケンスを受け取り、嗜好を予測します。
  - **リクエストボディ**:
    ```json
    {
      "timestamp": [1672531200, 1672531201, ...],
      "left_x": [0.5, 0.51, ...],
      "left_y": [0.4, 0.41, ...],
      "right_x": [0.52, 0.53, ...],
      "right_y": [0.42, 0.43, ...],
      "model_name": "lstm_method1",
      "method": "method1"
    }
    ```
  - **レスポンス (200 OK)**:
    ```json
    {
      "predictions": [0.1, 0.8, 0.05, 0.05],
      "confidence": 0.8,
      "processing_time": 0.12,
      "method": "method1",
      "model_type": "lstm"
    }
    ```

#### 主要な設定箇所
- **モデルディレクトリとデバイス設定 (`model/src/api/server.py`)**:
  - `server.py`内のグローバル変数`MODEL_CONFIG`で、モデルが格納されているディレクトリや、推論に`cpu`と`cuda`のどちらを使用するかがハードコードされています。新しいモデルアーキテクチャを追加する場合は、この辞書を編集する必要があります。
- **モデルのハイパーパラメータ (`model/src/models/**/*.yaml`)**:
  - 各モデルアーキテクチャのハイパーパラメータ（隠れ層のサイズ、層の数など）は、それぞれのディレクトリにある`config.yaml`で定義されています。
  - 例: `model/src/models/lstm/method1/config.yaml`
    ```yaml
    model_configs:
      lstm_method1:
        modelname: lstm
        method: method1
        input_size: 4
        hidden_size: 32
        num_layers: 4
        dropout: 0.2
    ```

### `eye_tracker` (視線追跡モジュール)

#### WebSocketプロトコル
- `app`はWebSocket経由で視線データをリアルタイムに受信します。
- **データ形式**:
  - サーバーから送信されるデータはJSON文字列です。
  - `type`フィールドを持たないものが視線データとなります。
  - **視線データ (例)**:
    ```json
    {
      "timestamp": 1672531202.5,
      "left_x": 0.55,
      "left_y": 0.45,
      "right_x": 0.56,
      "right_y": 0.46
    }
    ```

## 8. トラブルシューティング (Troubleshooting)

- **`docker-compose up`でエラーが発生する**:
  - Dockerデーモンが起動しているか確認してください。
  - ポート（`8000`など）が他のアプリケーションで使用されていないか確認してください。
- **GPUが認識されない (`model`コンテナ)**:
  - NVIDIAドライバとNVIDIA Container Toolkitがホストマシンに正しくインストールされているか確認してください。
  - `docker-compose.yml`の`deploy`セクションが正しく設定されているか確認してください。
- **Electronアプリの画面が真っ白になる**:
  - `app`コンテナのログを確認してください。
    ```bash
    docker-compose logs app
    ```
  - レンダラープロセスでJavaScriptエラーが発生している可能性があります。
