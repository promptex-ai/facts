import type { FactsModule } from 'fact-kit'
import { customDomainFacts } from './custom-domain.ts'
import { cacheFacts } from './cache.ts'
import { pricingFacts } from './pricing.ts'
import { deleteFacts } from './delete.ts'

const entry: FactsModule = {
  describes: {},
  facts: [...customDomainFacts, ...cacheFacts, ...pricingFacts, ...deleteFacts],
}

export default entry
