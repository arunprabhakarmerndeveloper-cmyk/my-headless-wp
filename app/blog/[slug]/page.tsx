import { fetchAPI } from '@/lib/fetchAPI';
import { getPostBySlugQuery } from '@/lib/queries';
import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';

// Define the type for Params as a Promise (Next.js 15+ requirement)
type Props = {
  params: Promise<{ slug: string }>;
};

// 1. Dynamic SEO Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // AWAIT the params here
  const { slug } = await params;

  const data = await fetchAPI(getPostBySlugQuery, {
    variables: { slug: slug }
  });

  if (!data.post) return {};

  return {
    title: data.post.seo?.title || data.post.title,
    description: data.post.seo?.metaDesc,
  };
}

// 2. The Page Component
export default async function Post({ params }: Props) {
  // AWAIT the params here before using them
  const { slug } = await params;

  const data = await fetchAPI(getPostBySlugQuery, {
    variables: { slug: slug }
  });

  // If the post doesn't exist in WordPress, show a 404
  if (!data.post) {
    notFound();
  }

  const post = data.post;

  return (
    <main className="min-h-screen bg-white pb-20">
      {/* Hero Section */}
      <div className="bg-gray-50 py-12 border-b">
        <div className="container mx-auto px-4 max-w-4xl">
           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
             {post.title}
           </h1>
           <div className="flex items-center text-gray-500 text-sm">
             <span>By {post.author?.node?.name}</span>
             <span className="mx-2">•</span>
             <span>{new Date(post.date).toLocaleDateString()}</span>
           </div>
        </div>
      </div>

      {/* Featured Image (if exists) */}
      {post.featuredImage?.node?.sourceUrl && (
         <div className="container mx-auto px-4 max-w-4xl -mt-8 mb-8 relative z-10">
            <Image 
              src={post.featuredImage.node.sourceUrl}
              width={800}
              height={400}
              alt={post.title}
              className="rounded-lg shadow-lg w-full"
            />
         </div>
      )}

      {/* The Content */}
      <article className="container mx-auto px-4 max-w-3xl">
        <div 
          className="prose lg:prose-xl prose-blue mx-auto mt-8 text-gray-800"
          dangerouslySetInnerHTML={{ __html: post.content }} 
        />
      </article>
    </main>
  );
}