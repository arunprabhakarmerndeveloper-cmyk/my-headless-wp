interface FAQProps {
  data: {
    sectionTitle: string;
    faq1Question: string;
    faq1Answer: string;
    faq2Question: string;
    faq2Answer: string;
    faq3Question: string;
    faq3Answer: string;
  };
}

export default function FAQ({ data }: FAQProps) {
  // Helper to group the separate fields into a clean array
  const questions = [
    { q: data.faq1Question, a: data.faq1Answer },
    { q: data.faq2Question, a: data.faq2Answer },
    { q: data.faq3Question, a: data.faq3Answer },
  ].filter(item => item.q); // Only show if question exists

  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          {data.sectionTitle}
        </h2>

        <div className="space-y-4">
          {questions.map((item, index) => (
            <details key={index} className="group bg-white rounded-lg shadow-sm border border-gray-200">
              <summary className="flex cursor-pointer items-center justify-between p-6 font-medium text-gray-900 hover:text-blue-600 transition">
                {item.q}
                <span className="ml-4 transition-transform group-open:rotate-180">
                  ⌄
                </span>
              </summary>
              <div 
                className="px-6 pb-6 text-gray-600 prose prose-blue"
                dangerouslySetInnerHTML={{ __html: item.a }}
              />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}