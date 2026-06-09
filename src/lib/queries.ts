import type { PortableTextBlock } from '@portabletext/types'
import { sanityClient } from './sanity'

export type SanityImage = {
  _type: 'image'
  asset: {
    _ref?: string
    _id?: string
    url?: string
  }
  alt?: string
}

export type PostListItem = {
  title: string
  slug: string
  publishedAt: string
  excerpt?: string
  coverImage?: SanityImage
}

export type Post = PostListItem & {
  body?: PortableTextBlock[]
  seoTitle?: string
  seoDescription?: string
}

const postListProjection = `{
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  coverImage{
    asset->,
    alt
  }
}`

const postDetailProjection = `{
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  coverImage{
    asset->,
    alt
  },
  seoTitle,
  seoDescription,
  body[]{
    ...,
    _type == "image" => {
      ...,
      asset->
    }
  }
}`

export async function getPublishedPosts(): Promise<PostListItem[]> {
  return sanityClient.fetch(
    `*[_type == "post" && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc) ${postListProjection}`,
  )
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug && defined(publishedAt) && publishedAt <= now()][0] ${postDetailProjection}`,
    { slug },
  )
}

export async function getAllPostSlugs(): Promise<string[]> {
  const rows: { slug: string }[] = await sanityClient.fetch(
    `*[_type == "post" && defined(publishedAt) && publishedAt <= now()]{"slug": slug.current}`,
  )
  return rows.map((row) => row.slug).filter(Boolean)
}
