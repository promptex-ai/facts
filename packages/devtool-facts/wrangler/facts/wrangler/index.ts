import type { FactsModule } from 'fact-kit'
import { flagshipFacts } from './flagship.ts'
import { wranglerFacts } from './wrangler.ts'
import { deleteFacts } from './delete.ts'

const entry: FactsModule = {
  describes: {},
  facts: [...wranglerFacts, ...flagshipFacts, ...deleteFacts],
}

export default entry
