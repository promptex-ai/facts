import type { FactsModule } from 'fact-kit'
import { deleteFacts } from './delete.ts'

// `layer: 'tool'` is not written: fact-kit 0.10.0, the version this repository pins, does not accept the field.
const entry: FactsModule = {
  describes: {},
  facts: [...deleteFacts],
}

export default entry
