import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'
import { sanityClient } from './sanity'

const builder = createImageUrlBuilder(sanityClient)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

export function coverImageUrl(source: SanityImageSource | null | undefined, width = 1200) {
  if (!source) return null
  return urlFor(source).width(width).auto('format').quality(85).url()
}
