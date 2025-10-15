概要
--------------------------------------

[shadcn/ui](https://ui.shadcn.com/) のサンプルです。

以下の要素を含みます：

- コンポーネント分割：
  - Atomic Design, Colocation
- スタイリング：
  - shadcn/ui, Tailwind CSS
- ルーティング：
  - React Router v7
- 状態管理：
  - Context
- テスト：
  - Vitest, RTL, MSW
    - `npm run dev:msw` -> ブラウザ環境（アプリ）でも MSW が API をモッキングします
    - `npm run test:coverage` -> テストの実行とカバレッジ結果の表示・レポート生成を行います
    - `npm run test:ui` -> Vitest UI を起動し、ブラウザでテスト実行・結果表示・カバレッジ詳細の閲覧が可能です
- バックエンド（未実装）：
  - JSONPlaceholder
- その他：
  - レスポンシブ, ダークモード

### デモ

[shadcn-sample-demo.webm](https://github.com/user-attachments/assets/42a62b55-ac8f-445c-a1f2-e86a669e6030)

レンダリング
--------------------------------------

### PC

<img width="3617" height="1392" alt="01_login" src="https://github.com/user-attachments/assets/dd5799ce-0cbc-4c1f-8cc9-fe4d112a76a6" />
<img width="3617" height="1392" alt="02_home" src="https://github.com/user-attachments/assets/fc168d57-53c6-4589-a68a-3f34607c1817" />
<img width="3617" height="1392" alt="03_users" src="https://github.com/user-attachments/assets/7c0ceaea-9e54-4bf3-93b9-72d8aad9004d" />
<img width="3617" height="1392" alt="04_user-modal" src="https://github.com/user-attachments/assets/8250e832-b3a0-46ce-a094-4d481ae3f886" />
<img width="3617" height="1392" alt="05_settings" src="https://github.com/user-attachments/assets/eb8b9fb3-d9ab-4e11-9629-e3f51fbf7eca" />
<img width="3617" height="1404" alt="06_not-found" src="https://github.com/user-attachments/assets/1a8b93b2-8d9e-4840-9871-8c2dddfc3cea" />

### SP

<img width="740" alt="01_login" src="https://github.com/user-attachments/assets/baf30f76-9032-4e19-b180-cba37fca7192" />
<img width="740" alt="02_home" src="https://github.com/user-attachments/assets/c05cb453-3e67-4db8-a401-317393e0db72" />
<img width="740" alt="03_drawer-menu" src="https://github.com/user-attachments/assets/173d90bf-02d2-40c0-a578-664f70475ffb" />
<img width="740" alt="04_users" src="https://github.com/user-attachments/assets/82cee95a-a5e3-40d9-941d-44c3ff423152" />
<img width="740" alt="05_user-modal" src="https://github.com/user-attachments/assets/1a6b81fc-ef32-404c-a59f-8a6701970dd9" />
<img width="740" alt="06_settings" src="https://github.com/user-attachments/assets/c9f1759b-66c7-41a8-b8b3-ba5aee09feab" />
<img width="740" height="1404" alt="07_not-found" src="https://github.com/user-attachments/assets/54e90092-b941-4a29-849e-8055f4bb3fa7" />

フォルダ構成
--------------------------------------

`tree -C --dirsfirst --noreport src`

<img width="520" alt="dir" src="https://github.com/user-attachments/assets/fc3122f5-baa1-4f22-8859-571abd0ec50b" />

Vitest UI
--------------------------------------

`npm run test:ui`

### ダッシュボード 

<img width="1682" height="1021" alt="01_dashboard" src="https://github.com/user-attachments/assets/2d2fbf7e-587e-4167-8178-40f4a774de7f" />

### カバレッジ詳細

<img width="1682" height="1021" alt="02_coverage" src="https://github.com/user-attachments/assets/0f883883-b407-4050-9578-bec346c3d13a" />






