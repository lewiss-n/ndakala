/**
 * Fills the database with Ndakala's content. Safe to run again: it only adds what is missing.
 *
 *   npm run seed
 *   docker compose run --rm seed
 *
 * The production server also does this by itself on start-up (AUTO_POPULATE=false turns that off).
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'
import { populateOnce } from './populate'

async function main() {
  const payload = await getPayload({ config })
  await populateOnce(payload)
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
