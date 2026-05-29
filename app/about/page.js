import client from '@/lib/apollo-client'
import { GET_ABOUT_PAGE_DATA } from '@/lib/queries'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'

export default async function AboutPage() {
  const { data } = await client.query({
    query: GET_ABOUT_PAGE_DATA,
  })

  const page = data?.page

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gray-900 text-white py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              {page?.title || 'About Us'}
            </h1>
            <div className="w-20 h-1 bg-white mx-auto rounded-full"></div>
          </div>
        </section>

        {/* Page Content */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            {page?.featuredImage?.node?.sourceUrl && (
              <div className="relative h-96 w-full mb-12 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={page.featuredImage.node.sourceUrl}
                  alt={page.featuredImage.node.altText || page.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            <div 
              className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: page?.content || '<p>Content coming soon from WordPress...</p>' }}
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
