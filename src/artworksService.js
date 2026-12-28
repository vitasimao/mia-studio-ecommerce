import { sanityClient, urlFor } from './sanity'

export async function getArtworks() {
  const query = `*[_type == "artwork"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    image,
    medium,
    dimensions,
    year,
    priceCLP,
    status,
    description
  }`

  const data = await sanityClient.fetch(query)

  return data.map((item) => ({
    ...item,
    imageUrl: item.image ? urlFor(item.image).width(1200).auto('format').url() : '',
    imageAlt: item.image?.alt || item.title
  }))
}

export async function getArtworkBySlug(slug) {
  const query = `*[_type == "artwork" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    category,
    image,
    medium,
    dimensions,
    year,
    priceCLP,
    status,
    edition,
    description
  }`

  const item = await sanityClient.fetch(query, { slug })
  if (!item) return null

  return {
    ...item,
    imageUrl: item.image ? urlFor(item.image).width(1400).auto('format').url() : '',
    imageAlt: item.image?.alt || item.title
  }
}