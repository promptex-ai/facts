import { factsOf, observedDoc } from 'fact-kit'

const mf = factsOf({
  tool: 'cloudflare-access',
  topics: ['service-token', 'delete'],
  source: observedDoc({
    url: 'https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/',
    fetched: '2026-12-16',
  }),
})

export const deleteFacts = [
  mf.statement(
    'service-token-delete',
    '刪除的 Access service token 無法復原，依賴它的服務從此連不到應用程式。停用的 token 仍留在帳戶裡，可以再啟用',
    {
      title: '刪除的 service token 無法復原',
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'Deleted tokens cannot be recovered',
          hash: 'sha256:3cb3dec7fa45baaa',
        },
        verifiedOn: '2026-12-16',
        screenedThrough: '2026-12-16',
      },
      note: '同一頁另寫依賴已刪 token 的服務 "can no longer reach your application"（hash sha256:f9700953f658e55d）。刪除 Access application 的效果與能否復原，官方只在 API 說明寫 "Deletes an application from Access."，沒寫更多',
    },
  ),
]
