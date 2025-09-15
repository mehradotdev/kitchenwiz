'use client';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: 'Do I have to sign up for a subscription?',
    answer:
      'Not at all! Our BACKUP frozen meals are available for individual purchase. Our ALREADY subscription is fully flexible—you can pause, skip, or cancel anytime.',
  },
  {
    question: 'What about allergies and dietary preferences?',
    answer:
      'We cater to allergies for gluten, shellfish, and nuts. We also offer a popular Flexitarian option (no red meat). Simply note your preferences when ordering.',
  },
  {
    question: 'How does the food stay fresh without preservatives?',
    answer:
      'We use two simple, natural methods: our ALREADY meals are delivered in a continuous cold chain, and our BACKUP meals are flash-frozen immediately after cooking to lock in freshness and flavor.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-sans font-bold uppercase text-gray-900 sm:text-4xl">
            Your Questions, Answered
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-bold text-gray-900">{faq.question}</h3>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-green-600" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-green-600" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
