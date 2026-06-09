import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: 'nqksp20b',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})
