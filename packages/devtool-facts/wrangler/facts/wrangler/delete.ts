import { factsOf, observedDoc } from 'fact-kit'

const mf = factsOf({
  tool: 'wrangler',
  topics: ['cli', 'delete'],
  source: observedDoc({
    url: 'https://developers.cloudflare.com/workers/wrangler/commands/workers/',
    fetched: '2026-12-16',
  }),
})

export const deleteFacts = [
  mf.statement(
    'delete-worker',
    '`wrangler delete` 刪除 Worker，連同它所有相關的 Cloudflare 開發者平台資源。帶 `--dry-run` 時不真的刪除，用來檢查 `wrangler delete` 的輸出。`--name` 指定 Worker 名稱，`--env` 指定環境',
    {
      title: 'wrangler delete 刪 Worker 與相關資源',
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'Delete your Worker and all associated Cloudflare developer platform resources',
          hash: 'sha256:d60463e68646f0c3',
        },
        verifiedOn: '2026-12-16',
        screenedThrough: '2026-12-16',
      },
      note: '`--dry-run` 的說明是 "Do not actually delete the Worker."（hash sha256:72fb00aaf44e8336）。「相關資源」包含哪些，以及對路由、自訂網域與 DNS 記錄的影響，官方沒列',
    },
  ),
]
