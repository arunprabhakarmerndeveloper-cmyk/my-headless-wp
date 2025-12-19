import { fetchAPI } from '@/lib/fetchAPI';
import { getPageBySlugQuery } from '@/lib/queries';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

const SLUG = 'services'; // <--- Matches your WP Page Slug exactly

// 1. SEO Metadata
export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAPI(getPageBySlugQuery, { variables: { slug: SLUG } });
  if (!data.page) return {};

  return {
    title: data.page.seo?.title || data.page.title,
    description: data.page.seo?.metaDesc,
    openGraph: {
      images: [data.page.seo?.opengraphImage?.sourceUrl || ''],
    },
  };
}

// 2. Page Content
export default async function ServicesPage() {
  const data = await fetchAPI(getPageBySlugQuery, { variables: { slug: SLUG } });

  // If page is not found in WP, show 404
  if (!data.page) notFound();

  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">{data.page.title}</h1>
      <div 
        className="prose lg:prose-xl prose-blue max-w-none"
        dangerouslySetInnerHTML={{ __html: data.page.content || '' }}
      />
    </main>
  );
}