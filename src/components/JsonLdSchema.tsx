import { db } from '@/lib/db'
import { testimonials, siteContent } from '@/db/schema'
import { eq, asc } from 'drizzle-orm'
import { buildLocalBusiness } from '@/lib/schema-org'

/**
 * JsonLdSchema — RSC
 * Lit les avis et le téléphone depuis la BDD, construit le JSON-LD LocalBusiness
 * et l'injecte dans un <script type="application/ld+json">.
 *
 * Positionné dans le <body> — Google indexe le JSON-LD partout dans le document.
 */
export default async function JsonLdSchema() {
  let reviews: Array<{ author: string; rating: number; content: string }> = []
  let phone = ''

  try {
    const [testimonialRows, phoneRow] = await Promise.all([
      db
        .select({
          author_name: testimonials.author_name,
          rating: testimonials.rating,
          content: testimonials.content,
        })
        .from(testimonials)
        .where(eq(testimonials.is_visible, true))
        .orderBy(asc(testimonials.display_order))
        .limit(10),
      db
        .select({ value: siteContent.value })
        .from(siteContent)
        .where(eq(siteContent.key, 'contact_phone'))
        .limit(1),
    ])

    reviews = testimonialRows.map((t) => ({
      author: t.author_name,
      rating: t.rating,
      content: t.content,
    }))

    if (phoneRow[0]) phone = phoneRow[0].value
  } catch (err) {
    console.error('[JsonLdSchema] Erreur BDD', err)
  }

  const schema = buildLocalBusiness({ phone, reviews })

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
