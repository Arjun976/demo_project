import client from '@/lib/apollo-client'
import { GET_HOMEPAGE_DATA } from '@/lib/queries'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'

export default async function HomePage() {

  // This is how you fetch GraphQL data in a Server Component
  // Works identically with real WordPress WPGraphQL
  const { data } = await client.query({
    query: GET_HOMEPAGE_DATA,
  })

  const pageData = data?.page?.homepageFields
  const services = data?.services

  return (
    <div className="min-h-screen flex flex-col">

      <Header />

      <main className="flex-1">

        {/* Banner Section */}
        <section className="bg-gray-900 text-white py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              {pageData?.bannerTitle}
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              {pageData?.bannerDescription}
            </p>
            <Link
              href={pageData?.bannerButtonLink || '/contact'}
              className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              {pageData?.bannerButtonText}
            </Link>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 px-6 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Our Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services?.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  {service.featuredImage?.node?.sourceUrl && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={service.featuredImage.node.sourceUrl}
                        alt={service.featuredImage.node.altText || service.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.excerpt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {pageData?.aboutTitle}
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              {pageData?.aboutDescription}
            </p>
          </div>
        </section>

      </main>

      <Footer />

    </div>
  )
}