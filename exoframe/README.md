# ExoFrame (MVP)

ExoFrame 是一個把模型能力包裝成「可執行任務代理流程」的最小可行框體。它不是聊天殼，而是以 `validate -> plan -> execute -> verify` 為核心流程，並可透過 OpenClaw plugin 對外提供工具與 RPC。

## 專案結構

```text
exoframe/
  packages/
    core/               # 不依賴 OpenClaw 的能力核心
    openclaw-plugin/    # OpenClaw 插件轉接層
  skills/exoframe/      # ExoFrame 使用規則與模板
  scripts/              # build/pack 助手腳本
```

## 安裝依賴

```bash
npm install
```

## Build

```bash
npm run build
```

## 打包 Plugin

```bash
npm run plugin:pack
```

## 在 OpenClaw 以本地路徑安裝 Plugin

```bash
openclaw plugins install -l ./packages/openclaw-plugin
```

## Skill 應放在哪裡

將 `skills/exoframe` 複製到你的 Codex/OpenClaw skills 目錄（例如 `$CODEX_HOME/skills/exoframe`），讓代理可依規則觸發 ExoFrame。

## 目前 MVP 的擴充方向

- 將 `execute` 接到真實 runtime（例如沙盒、job queue、遠端 worker）。
- 將 `exoframe_status` 接到持久化儲存層，支援 runId 查詢歷史。
- 在 plugin 加入更完整權限模型（讀寫限制、檔案白名單）。
- 增加更多 skill templates（PR 修復、發布流程、回歸驗證）。
