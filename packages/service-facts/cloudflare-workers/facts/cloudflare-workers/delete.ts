import { factsOf, observedDoc } from 'fact-kit'

const scriptDeleteApi = 'https://developers.cloudflare.com/api/resources/workers/subresources/scripts/methods/delete/'
const migrationsDoc = 'https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/'
const customDomainsDoc = 'https://developers.cloudflare.com/workers/configuration/routing/custom-domains/'

const mf = factsOf({
  tool: 'cloudflare-workers',
  topics: ['delete'],
  source: observedDoc({ url: scriptDeleteApi, fetched: '2026-12-16' }),
})

export const deleteFacts = [
  mf.statement(
    'delete-script-force',
    '用 API 刪除 Worker 時帶 `force=true`，即使其他 Worker 還引用它也會刪除，那些 Worker 的 service binding 可能失效。被刪 Worker 實作的 Durable Object namespace 會一併刪除，即使其他 Worker 還引用它們',
    {
      title: '強制刪除 Worker 會連帶刪掉它實作的 Durable Object',
      topics: ['api', 'durable-objects'],
      verify: {
        probe: {
          kind: 'hash',
          anchor:
            'Durable Object namespaces implemented by the deleted Worker are deleted even if other Workers reference them',
          hash: 'sha256:0f7238faa25636cb',
        },
        verifiedOn: '2026-12-16',
        screenedThrough: '2026-12-16',
      },
      note: '這段寫在 Delete Worker API 的 `force` 參數說明。不帶 `force` 而 Worker 仍被引用時會怎樣，官方沒寫',
    },
  ),
  mf.statement(
    'durable-object-class-delete',
    '把 Durable Object class 在 `exports` 的項目改成 `deleted` tombstone，會永久刪除它的 namespace 與所有儲存的資料，不是軟刪除。用 `exports` 刪掉的 namespace 沒有可以找回的垃圾桶',
    {
      title: '刪除 Durable Object class 會永久刪掉資料',
      topics: ['durable-objects', 'migration'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'removes its namespace and all of its stored data permanently',
          hash: 'sha256:ef9c3f6ee72fcd19',
        },
        verifiedOn: '2026-12-16',
        screenedThrough: '2026-12-16',
      },
      note: '同一頁另寫 "There is no Trash for Durable Object namespaces"（hash sha256:0e04685f87901b6c）。官方頁的刪除步驟是：從 Worker 程式移除 class、從 `durable_objects.bindings` 移除綁定、把 `exports` 的項目改成 `{ "type": "durable-object", "state": "deleted" }`',
      source: observedDoc({ url: migrationsDoc, fetched: '2026-12-16' }),
    },
  ),
  mf.statement(
    'custom-domain-delete-certificate',
    '刪除 Workers 的 Custom Domain 時，它關聯的 Advanced Certificate 不會自動刪除',
    {
      title: '刪 Custom Domain 不會刪憑證',
      topics: ['custom-domain'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'the associated Advanced Certificate is not automatically deleted',
          hash: 'sha256:0eb2a0ed82302b66',
        },
        verifiedOn: '2026-12-16',
        screenedThrough: '2026-12-16',
      },
      note: '刪除 Custom Domain 或刪除 Worker 時，Cloudflare 替 Custom Domain 建的 DNS 記錄會不會一併移除，官方沒寫',
      source: observedDoc({ url: customDomainsDoc, fetched: '2026-12-16' }),
    },
  ),
]
