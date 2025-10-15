// Vite 環境変数の型定義

interface ImportMetaEnv {
  readonly VITE_MSW_ENABLED: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
