// delete-remaining-duplicates.mjs
import {createClient} from '@sanity/client'
import readline from 'node:readline/promises'
import 'dotenv/config'

const client = createClient({
  projectId: 'frb1hevx',
  dataset: 'production',
  token: process.env.SANITY_API_TOKEN, 
  apiVersion: '2024-01-01',
  useCdn: false,
})

// We target the remaining developments from your import + any doc created on/after the import date
const docs = await client.fetch(`
  *[
    _type == "ukApartmentUnit" && 
    (
      slug.current match "fountain-court-*" ||
      slug.current match "the-hilight-*" ||
      slug.current match "wharfside-*" ||
      slug.current match "the-moxon-*" ||
      slug.current match "obsidian-*" ||
      slug.current match "kantha-quarter-*" ||
      slug.current match "waterhouse-gardens-*" ||
      _createdAt >= "2026-12-07T00:00:00Z"
    )
  ] | order(_createdAt desc) {
    _id, 
    _createdAt, 
    availabilityStatus,
    unitTitle, 
    "slug": slug.current
  }
`)

console.log(`Found ${docs.length} remaining duplicate document(s) that will be deleted:\n`)

for (const d of docs) {
  const date = new Date(d._createdAt).toLocaleDateString()
  console.log(`[${date}] [${d.availabilityStatus}] ${d.slug}`)
}

if (docs.length === 0) {
  console.log('\nNo remaining duplicates found. Nothing to delete.')
  process.exit(0)
}

// Dry run safety check
if (!process.argv.includes('--confirm')) {
  console.log('\n---')
  console.log('DRY RUN: Nothing has been deleted.')
  console.log('Check the list above. If it matches your remaining imported duplicates, run:')
  console.log('  node delete-remaining-duplicates.mjs --confirm')
  process.exit(0)
}

// Confirmation prompt
const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const answer = await rl.question(`\nType "DELETE" to permanently remove these ${docs.length} document(s): `)
rl.close()

if (answer.trim() !== 'DELETE') {
  console.log('Aborted.')
  process.exit(1)
}

// Delete in chunks of 100
const CHUNK = 100
let deleted = 0
for (let i = 0; i < docs.length; i += CHUNK) {
  const tx = client.transaction()
  docs.slice(i, i + CHUNK).forEach(d => tx.delete(d._id))
  await tx.commit({ visibility: 'async' })
  deleted += Math.min(CHUNK, docs.length - i)
  console.log(`Deleted ${deleted}/${docs.length}...`)
}

console.log(`\nDone. Successfully deleted ${deleted} document(s).`)