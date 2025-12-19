import { fetchAPI } from '@/lib/fetchAPI';
import { getSiteInfoQuery, getAllPostsQuery, getPageBySlugQuery } from '@/lib/queries';
import { Metadata } from 'next';
import Link from 'next/link';
// Import our new components
import Hero from './components/Hero';
import FAQ from './components/FAQ';

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAPI(getPageBySlugQuery, { variables: { slug: 'home' } }); 
  return {
    title: data.page?.seo?.title,
    description: data.page?.seo?.metaDesc,
  };
}

export default async function Home() {
  const [siteData, postsData, homePageData] = await Promise.all([
    fetchAPI(getSiteInfoQuery),
    fetchAPI(getAllPostsQuery),
    fetchAPI(getPageBySlugQuery, { variables: { slug: 'home' } }) 
  ]);

  const acfData = homePageData.page?.homepageComponents;
  const posts = postsData.posts.nodes;

  // --- NEW STEP: GENERATE FAQ SCHEMA ---
  // We check if FAQ data exists, then map it to Google's standard format
  let jsonLd = null;

  if (acfData?.faqSection) {
    const faq = acfData.faqSection;
    
    // Create a clean array of valid Q&A pairs
    const questions = [
      { q: faq.faq1Question, a: faq.faq1Answer },
      { q: faq.faq2Question, a: faq.faq2Answer },
      { q: faq.faq3Question, a: faq.faq3Answer },
    ].filter(item => item.q && item.a); // Remove empty slots

    // Build the Official Schema Object
    if (questions.length > 0) {
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': questions.map(item => ({
          '@type': 'Question',
          'name': item.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': item.a, // Google allows HTML in answers
          },
        })),
      };
    }
  }

  return (
    <main className="min-h-screen bg-white">
      
      {/* --- INJECT SCHEMA MARKUP --- */}
      {/* This invisible script tells Google: "Hey, this page has FAQs!" */}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* 1. HERO SECTION */}
      {acfData?.heroSection && (
        <Hero data={acfData.heroSection} />
      )}

      {/* 2. FAQ SECTION */}
      {acfData?.faqSection && (
        <FAQ data={acfData.faqSection} />
      )}

      {/* 3. LATEST POSTS */}
      <div className="bg-white py-20 border-t">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-gray-900 text-center">
            Latest Resources
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: any) => (
              <article key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden border">
                  <div className="p-6">
                    <p className="text-xs text-gray-500 mb-2">{new Date(post.date).toLocaleDateString()}</p>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{post.title}</h3>
                    <div className="text-gray-600 text-sm mb-4 line-clamp-3" dangerouslySetInnerHTML={{ __html: post.excerpt }} />
                    <Link href={`/blog/${post.slug}`} className="text-blue-600 font-medium hover:underline">Read More →</Link>
                  </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}