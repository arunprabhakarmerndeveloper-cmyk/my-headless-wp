import Link from 'next/link';
import Image from 'next/image';

interface HeroProps {
  data: {
    title: string;
    description: string;
    button1Text: string;
    button1Link: string;
    button2Text: string;
    button2Link: string;
    heroImage?: {
      node: {
        sourceUrl: string;
        altText: string;
      };
    };
  };
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32 flex flex-col-reverse lg:flex-row items-center">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/2 lg:pr-12 text-center lg:text-left mt-8 lg:mt-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            {data.title}
          </h1>
          
          {/* We use dangerouslySetInnerHTML for description because it's a WYSIWYG field (HTML) */}
          <div 
            className="text-lg text-gray-600 mb-8 prose prose-lg"
            dangerouslySetInnerHTML={{ __html: data.description }}
          />

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            {data.button1Text && (
              <Link 
                href={data.button1Link || '#'} 
                className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                {data.button1Text}
              </Link>
            )}
            {data.button2Text && (
              <Link 
                href={data.button2Link || '#'} 
                className="px-8 py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg hover:bg-gray-200 transition border"
              >
                {data.button2Text}
              </Link>
            )}
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2 relative">
          {data.heroImage?.node?.sourceUrl ? (
            <Image
              src={data.heroImage.node.sourceUrl}
              alt={data.heroImage.node.altText || data.title}
              width={600}
              height={500}
              priority
              className="rounded-xl shadow-2xl w-full h-auto object-cover"
            />
          ) : (
            <div className="bg-gray-200 h-64 w-full rounded-xl flex items-center justify-center text-gray-400">
              No Image Found
            </div>
          )}
        </div>
      </div>
    </section>
  );
}