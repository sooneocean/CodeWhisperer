---
name: exoframe
description: 在需要把任務轉成可執行工作流且需要明確驗證輸出時使用ExoFrame。
---

# ExoFrame Skill

## 何時使用
- 當任務需要從需求整理、執行到驗證的完整流程，而不是只做概念解釋。
- 當你需要可追蹤輸出（summary、outputs、nextActions）做後續交接。
- 當任務牽涉專案內檔案與命令操作時，優先使用 `exoframe_run`。

## 優先原則
1. 先判斷是否真的需要「執行」；若只是釐清需求，先停在 `draft`。
2. 若資訊不完整，預設採 `draft`，先產出可驗證計畫再升級到 `execute`。
3. 執行後一定要看驗證輸出與 nextActions，避免靜默失敗。

## 參數策略
- `task`: 使用可執行、可驗收的動詞句（例如「建立可編譯 plugin 骨架」）。
- `context`: 放專案路徑、工具版本、外部限制。
- `constraints`: 放不可違反的規則（例如不能改動某資料夾）。
- `files`: 明確列出要修改或檢查的檔案，減少誤判。
- `mode`:
  - `draft`: 僅規劃與風險辨識。
  - `execute`: 實作與輸出結果。
  - `review`: 驗證既有輸出並提出修正。

## 禁忌
- 不要在沒有確認檔案存在時，猜測檔名或命令。
- 不要在缺少必要參數時硬跑 `execute`。
- 不要把 ExoFrame 當聊天模版；它是任務執行工作流框體。

## 示例：將 npm 專案轉為 OpenClaw plugin 骨架
```json
{
  "task": "將既有 npm 專案建立為可安裝的 OpenClaw plugin 骨架",
  "context": {
    "workspaceRoot": "/workspace/my-project",
    "runtime": "node22"
  },
  "constraints": [
    "保留既有src目錄不刪除",
    "plugin設定需含configSchema"
  ],
  "files": [
    "package.json",
    "openclaw.plugin.json",
    "src/index.ts"
  ],
  "mode": "execute"
}
```
