import { factsOf, observedDoc } from 'fact-kit'

const mf = factsOf({
  tool: 'cloudflare-r2',
  topics: ['delete'],
  source: observedDoc({ url: 'https://developers.cloudflare.com/r2/buckets/delete-buckets/', fetched: '2026-12-16' }),
})

export const deleteFacts = [
  mf.statement('bucket-delete-requires-empty', 'R2 bucket 要先完全清空才能刪除。清空 bucket 刪掉的物件無法復原', {
    title: '刪 bucket 前要先清空',
    verify: {
      probe: {
        kind: 'hash',
        anchor: 'A bucket must be completely empty before it can be deleted',
        hash: 'sha256:f91290b8b7826ff8',
      },
      verifiedOn: '2026-12-16',
      screenedThrough: '2026-12-16',
    },
    note: '同一頁另寫 "Emptying a bucket is irreversible."（hash sha256:d8fc81d918481e8e）。刪除 bucket 本身能否復原，官方沒寫',
  }),
]
