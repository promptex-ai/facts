import { factsOf, observedDoc, observedSpike } from 'fact-kit'

const mf = factsOf({
  tool: 'github-actions',
  topics: ['actions'],
  source: observedDoc({
    url: 'https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax',
    fetched: '2026-09-30',
  }),
})

export const actionsFacts = [
  mf.statement(
    'default-token-events',
    '以 `GITHUB_TOKEN` 觸發的事件不建立新的 workflow run，例外是 `workflow_dispatch`、`repository_dispatch`。它建立或更新的 PR 會觸發需要核准的 run',
    {
      title: '預設 token 觸發的事件',
      topics: ['github-token'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'will not create a new workflow run, with the following exceptions',
          hash: 'sha256:5d6a7b60b1d1a6c4',
        },
        verifiedOn: '2026-09-29',
        screenedThrough: '2026-09-29',
      },
      source: observedDoc({
        url: 'https://docs.github.com/en/actions/concepts/security/github_token',
        fetched: '2026-09-29',
      }),
    },
  ),
  mf.statement('tag-triggered-workflow', '由推送 tag 觸發時，用的是 tag 指向的 commit 上的 workflow 檔', {
    title: 'tag 觸發的 workflow',
    topics: ['tag'],
    verify: {
      probe: { kind: 'hash', anchor: 'Tip commit pushed to the ref', hash: 'sha256:853b348f9c02dcd3' },
      verifiedOn: '2026-09-29',
      screenedThrough: '2026-09-29',
    },
    source: observedDoc({
      url: 'https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows',
      fetched: '2026-09-29',
    }),
  }),
  mf.statement(
    'environment-plan-limit',
    'private 倉庫的人工核准（required reviewers）只有 Enterprise 方案可用。deployment branch 與 tag 規則在 private 倉庫要 Pro 或 Team 以上',
    {
      title: 'Environment 的方案限制',
      topics: ['environment', 'plan'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'required reviewers are only available for public repos',
          hash: 'sha256:8fc98ecff0425253',
        },
        verifiedOn: '2026-09-29',
        screenedThrough: '2026-09-29',
      },
      source: observedDoc({
        url: 'https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments',
        fetched: '2026-09-29',
      }),
    },
  ),
  mf.statement(
    'environment-secrets-free-private',
    '文件寫 GitHub Free 只能替公開倉庫設 environment，但實測 Free 方案組織的私有倉庫有 `production` environment 與它的 secrets，job 寫 `environment: production` 讀得到這些 secrets。這個 environment 沒有保護規則',
    {
      title: 'Free 組織私有倉庫的 environment secrets',
      topics: ['environment', 'plan', 'secrets'],
      verify: {
        probe: {
          kind: 'manual',
          reason:
            '要一個 Free 方案組織的私有倉庫與一個有 secret 的 environment。推一個 job 寫 `environment: <名稱>` 的 workflow，只印 secret 是否非空。成立的條件是 run 成功且印出非空',
        },
        verifiedOn: '2026-10-26',
        screenedThrough: '2026-10-26',
      },
      note: '`gh api orgs/carlos-space` 的方案是 free，carlos-space/notchhub 是私有倉庫。environment 與 secrets 由 Infisical 同步建立，run 40241815759 在 ubuntu-latest 讀到 9 個非空的 secret。文件原句在 https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments 的 `Users with GitHub Free plans can only configure environments for public repositories`',
      source: { kind: 'observed', basis: 'measured', fetched: '2026-10-26' },
    },
  ),
  mf.statement('environment-tag-rule', 'Environment 設了 deployment branch 或 tag 規則時，ref 不符合的 job 不會執行', {
    title: 'Environment 的 tag 規則',
    topics: ['environment', 'tag'],
    verify: {
      probe: {
        kind: 'hash',
        anchor: 'Only branches and tags that match your specified name patterns can deploy',
        hash: 'sha256:78601a43a3caf8df',
      },
      verifiedOn: '2026-09-29',
      screenedThrough: '2026-09-29',
    },
    source: observedDoc({
      url: 'https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments',
      fetched: '2026-09-29',
    }),
  }),
  mf.statement(
    'token-permissions-default',
    '`GITHUB_TOKEN` 的權限起點是企業、組織或倉庫設定的預設值，之後才依 workflow 層與 job 層的 `permissions` 調整',
    {
      title: 'GITHUB_TOKEN 的預設權限',
      topics: ['github-token'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'initially set to the default setting for the enterprise, organization, or repository',
          hash: 'sha256:f35603d11fcafb98',
        },
        verifiedOn: '2026-09-30',
        screenedThrough: '2026-09-30',
      },
    },
  ),
  mf.statement('token-permissions-key', '`permissions` 只要指定其中任一項，沒指定的權限都設為 `none`', {
    title: 'permissions 的未指定項',
    topics: ['github-token'],
    verify: {
      probe: {
        kind: 'hash',
        anchor: 'all of those that are not specified are set to none',
        hash: 'sha256:f30ab691835a0c5a',
      },
      verifiedOn: '2026-09-30',
      screenedThrough: '2026-09-30',
    },
  }),
  mf.statement(
    'action-sha-pinning',
    '把 action 釘在完整長度的 commit SHA，是目前把 action 當成不可變版本使用的唯一辦法',
    {
      title: 'action 的版本固定',
      topics: ['security'],
      verify: {
        probe: {
          kind: 'hash',
          anchor:
            'Pinning an action to a full-length commit SHA is currently the only way to use an action as an immutable release',
          hash: 'sha256:133dedece469e443',
        },
        verifiedOn: '2026-09-30',
        screenedThrough: '2026-09-30',
      },
      source: observedDoc({
        url: 'https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions',
        fetched: '2026-09-30',
      }),
    },
  ),
  mf.statement(
    'pnpm-action-setup-v6-1-0',
    '`pnpm/action-setup` v6.1.0 的 commit 是 `ea17c68df8912ef543352723c149a84f56e3d413`。目標是 pnpm 12 時，它用原生 bootstrap 12.3.4，目標也是 12.3.4 就不 self-update，只裝一次。舊 pin `0977fd99…` 是 v6.0.10，一律先裝 pnpm 11.19.0 再 self-update',
    {
      title: 'pnpm/action-setup v6.1.0 的 commit 與 bootstrap 版本',
      topics: ['pnpm'],
      verify: {
        probe: {
          kind: 'manual',
          reason:
            '執行 `gh api repos/pnpm/action-setup/commits/v6.1.0 --jq .sha`，輸出要是 ea17c68df8912ef543352723c149a84f56e3d413。再用 `gh api repos/pnpm/action-setup/tarball/v6.1.0` 取源碼，讀 `src/install-pnpm/bootstrap/native-lock.json` 的 `node_modules/pnpm` 版本，要是 12.3.4',
        },
        verifiedOn: '2026-11-05',
        screenedThrough: '2026-11-05',
      },
      note: 'v6.1.0 是 annotated tag（tag 物件 d9184bf108216479bc5a137cc391f4d7b14c870b）。bootstrap 版本出自 tag 源碼 `src/install-pnpm/bootstrap/native-lock.json:127-128`，`src/install-pnpm/run.ts:106-108` 在目標等於 bootstrap 版本時直接返回，不 self-update。sandbox 連跑 3 輪共用同一個 store，v6.1.0 只裝 1 次且 store 完好，v6.0.10 的第 2、3 輪報 `ERR_PNPM_BROKEN_PNPM_INSTALL`（pnpm/pnpm#17582）',
      source: observedDoc({ url: 'https://github.com/pnpm/action-setup/releases/tag/v6.1.0', fetched: '2026-11-05' }),
    },
  ),
  mf.statement(
    'checkout-persist-credentials',
    '`actions/checkout` 的 `persist-credentials` 預設為 true，會把 token 或 SSH key 設進本機的 git 設定，後續步驟的 git 指令就帶著憑證',
    {
      title: 'checkout 的憑證',
      topics: ['checkout'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'Whether to configure the token or SSH key with the local git config',
          hash: 'sha256:433bc33c8af7440e',
        },
        verifiedOn: '2026-09-30',
        screenedThrough: '2026-09-30',
      },
      source: observedDoc({ url: 'https://github.com/actions/checkout/blob/main/README.md', fetched: '2026-09-30' }),
    },
  ),
  mf.statement(
    'checkout-credentials-location',
    '`actions/checkout` 從 v6 起，保留的憑證存在 `$RUNNER_TEMP` 底下的另一個檔，不再直接寫進 `.git/config`。`git fetch`、`git push` 這類指令照常可用',
    {
      title: 'checkout 憑證的存放位置',
      topics: ['checkout'],
      verify: {
        probe: { kind: 'hash', anchor: 'separate file under', hash: 'sha256:4dfbdf5ccfcebb83' },
        verifiedOn: '2026-09-30',
        screenedThrough: '2026-09-30',
      },
      source: observedDoc({ url: 'https://github.com/actions/checkout/blob/main/README.md', fetched: '2026-09-30' }),
    },
  ),
  mf.statement(
    'job-timeout-default',
    '`jobs.<job_id>.timeout-minutes` 的預設值是 360 分鐘，超過時 GitHub 自動取消 job',
    {
      title: 'job 的逾時',
      topics: ['timeout'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'The maximum number of minutes to let a job run before GitHub automatically cancels it. Default: 360',
          hash: 'sha256:092d3f8fb508053d',
        },
        verifiedOn: '2026-09-30',
        screenedThrough: '2026-09-30',
      },
    },
  ),
  mf.statement(
    'concurrency-group',
    '同一個 concurrency 群組同一時間只會跑一個 job 或 workflow。群組內已有一個在跑時，新排入的先等待，並取代原本等待中的那一個',
    {
      title: 'concurrency 群組',
      topics: ['concurrency'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'only a single job or workflow using the same concurrency group will run at a time',
          hash: 'sha256:4963c67c7b34e41a',
        },
        verifiedOn: '2026-09-30',
        screenedThrough: '2026-09-30',
      },
      source: observedDoc({
        url: 'https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/control-the-concurrency-of-workflows-and-jobs',
        fetched: '2026-09-30',
      }),
    },
  ),
  mf.statement(
    'oidc-workflow-ref',
    'OIDC token 的 `workflow_ref` 記的是被觸發的 workflow 檔。以 `workflow_call` 呼叫的可重用 workflow，記在 `job_workflow_ref`',
    {
      title: 'OIDC token 記的 workflow',
      topics: ['authentication'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'For jobs using a reusable workflow, the ref path to the reusable workflow',
          hash: 'sha256:57fcb74dd1416a79',
        },
        verifiedOn: '2026-10-02',
        screenedThrough: '2026-10-02',
      },
      source: observedDoc({ url: 'https://docs.github.com/en/actions/reference/security/oidc', fetched: '2026-10-02' }),
    },
  ),
  mf.statement(
    'public-repo-hosted-runner-free',
    'public 倉庫使用標準的 GitHub 託管 runner 不計費，也不扣方案內含的分鐘數。larger runner 在 public 倉庫照樣計費',
    {
      title: 'public 倉庫的託管 runner 用量',
      topics: ['runner', 'billing'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'Standard GitHub-hosted runners in public repositories',
          hash: 'sha256:0b48e74e56a25382',
        },
        verifiedOn: '2026-10-29',
        screenedThrough: '2026-10-29',
      },
      source: observedDoc({
        url: 'https://docs.github.com/en/billing/concepts/product-billing/github-actions',
        fetched: '2026-10-29',
      }),
    },
  ),
  mf.statement(
    'runner-group-public-repos',
    'runner group 的 `allows_public_repositories` 預設是 false，這時 public 倉庫的 job 不會派到這個 group 的 self-hosted runner。組織自帶的 Default group 也是 false',
    {
      title: 'runner group 與 public 倉庫',
      topics: ['runner'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'Whether the runner group can be used by public repositories',
          hash: 'sha256:b67c9a4e1ac774aa',
        },
        verifiedOn: '2026-10-29',
        screenedThrough: '2026-10-29',
      },
      note: 'Default group 的值由 `gh api orgs/carlos-space/actions/runner-groups` 與 `gh api orgs/Promptex-AI/actions/runner-groups` 實測，兩個組織的 Default group 都回 `allows_public_repositories: false`（2026-10-29）',
      source: observedDoc({
        url: 'https://docs.github.com/en/rest/actions/self-hosted-runner-groups',
        fetched: '2026-10-29',
      }),
    },
  ),
  mf.statement(
    'artifact-retention-days',
    '`actions/upload-artifact` 的 `retention-days` 設定 artifact 幾天後過期，最小 1 天。0 表示用倉庫的預設保留天數。上限是 90 天，倉庫設定可以改',
    {
      title: 'artifact 的保留天數',
      topics: ['artifact'],
      verify: {
        probe: { kind: 'hash', anchor: 'Minimum 1 day', hash: 'sha256:6acf29ff44baa5de' },
        verifiedOn: '2026-10-29',
        screenedThrough: '2026-10-29',
      },
      source: observedDoc({
        url: 'https://github.com/actions/upload-artifact/blob/main/action.yml',
        fetched: '2026-10-29',
      }),
    },
  ),
  mf.statement(
    'masked-value-not-output',
    "值用 `::add-mask::` 遮蔽之後，就不能再把它設成 output。官方文件寫「after you mask a value, you won't be able to set that value as an output」，並說要在 job 或 workflow 之間傳遮蔽過的值，要先把它存進密鑰庫，後面的 job 或 workflow 再從密鑰庫取",
    {
      title: '遮蔽過的值不能設成 output',
      topics: ['secrets', 'workflow-commands'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: "after you mask a value, you won't be able to set that value as an output",
          hash: 'sha256:d4de0cf6969116c4',
        },
        verifiedOn: '2026-12-03',
        screenedThrough: '2026-12-03',
      },
      source: observedDoc({
        url: 'https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands',
        fetched: '2026-12-03',
      }),
    },
  ),
  mf.statement(
    'dependabot-secrets',
    'Dependabot 事件觸發的 workflow run，能用的 secrets 只有 Dependabot secrets，GitHub Actions 的 secrets 不能用。這一頁沒有寫 `id-token` 或 OIDC，所以 Dependabot 觸發的 run 能不能取得 OIDC token，官方文件沒有說明',
    {
      title: 'Dependabot 觸發的 run 只有 Dependabot secrets',
      topics: ['secrets', 'dependabot'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'the only secrets available to the workflow are Dependabot secrets',
          hash: 'sha256:c8179a3ae128ac00',
        },
        verifiedOn: '2026-12-03',
        screenedThrough: '2026-12-03',
      },
      source: observedDoc({
        url: 'https://docs.github.com/en/code-security/reference/supply-chain-security/troubleshoot-dependabot/dependabot-on-actions',
        fetched: '2026-12-03',
      }),
    },
  ),
  mf.statement(
    'dependabot-token-read-only',
    'Dependabot 事件觸發的 workflow run，預設拿到唯讀權限的 `GITHUB_TOKEN`。要加權限時在 workflow 用 `permissions` 鍵',
    {
      title: 'Dependabot 觸發的 run 的 GITHUB_TOKEN 預設唯讀',
      topics: ['github-token', 'dependabot'],
      verify: {
        probe: {
          kind: 'hash',
          anchor: 'get a GITHUB_TOKEN with read-only permissions',
          hash: 'sha256:36f5b17644a3f181',
        },
        verifiedOn: '2026-12-03',
        screenedThrough: '2026-12-03',
      },
      source: observedDoc({
        url: 'https://docs.github.com/en/code-security/reference/supply-chain-security/troubleshoot-dependabot/dependabot-on-actions',
        fetched: '2026-12-03',
      }),
    },
  ),
  mf.statement(
    'oidc-ref-by-event',
    '實跑結果（2026-12-05，workflow 有 `permissions: id-token: write`）：`workflow_run`、`pull_request_target`、`pull_request` 與 Dependabot 推自己分支的 `push`，run 都拿得到 OIDC token，觸發者是 Dependabot 也一樣。token 的 `ref` 依事件而不同。`workflow_run`（接在預設分支的 workflow 後）的 `ref` 是預設分支 `refs/heads/main`。`pull_request_target` 的 `ref` 是 PR 的 base 分支，不是 head 分支，這次 PR 開往 main，所以是 `refs/heads/main`，開往其他分支的 PR 沒有實跑。`pull_request` 的 `ref` 是 `refs/pull/<n>/merge`。Dependabot 的 `push` 的 `ref` 是它的分支 `refs/heads/dependabot/...`。`sub` 的結尾：`workflow_run` 是 `:ref:refs/heads/main`，和 push 預設分支相同。`pull_request_target` 與 `pull_request` 都是 `:pull_request`，所以 `sub` 分不出這兩個事件。`event_name` 記真正的事件名。`pull_request_target` 的 `head_ref` 是 PR 的 head 分支，`job_workflow_ref` 指向預設分支上的 workflow 檔。測試倉庫的 `sub` 擁有者與倉庫段帶不可變 ID，形如 `repo:<owner>@<id>/<repo>@<id>:...`，沒查它是不是組織設定。範圍：只驗了同倉分支開的 PR 與 Dependabot 開的 PR，從 fork 開的 PR 沒有實跑',
    {
      title: '各事件的 OIDC token 的 ref 與 sub',
      topics: ['authentication', 'dependabot'],
      verify: {
        probe: {
          kind: 'manual',
          reason:
            '在 `permissions: id-token: write` 的 workflow（觸發事件含 `workflow_run`、`pull_request_target`、`pull_request`）用 `ACTIONS_ID_TOKEN_REQUEST_URL` 取 token，只印 `sub`、`ref`、`event_name`、`job_workflow_ref`、`actor`、`head_ref` 這幾個 claim，不印 token。成立的條件是各事件的 `ref` 與 `sub` 結尾和這筆 fact 寫的一致',
        },
        verifiedOn: '2026-12-05',
        screenedThrough: '2026-12-05',
      },
      note: '測試倉庫 unikeel/keyvoke-ci-test，workflow oidc-probe.yml。run id：workflow_run 47388979392、同倉 PR #2 的 pull_request_target 47389095699 與 pull_request 47389095367、Dependabot PR #3 的 pull_request_target 47389888086 與 pull_request 47389893497、Dependabot 推自己分支的 push 47389874916。拿到的 token 只讀 claims，沒有記錄 token 值。官方文件沒說 Dependabot 的 run 能否取得 OIDC，見 `github-actions.dependabot-secrets`，這一筆是實跑補上的觀察',
      source: observedSpike({ fetched: '2026-12-05' }),
    },
  ),
]
