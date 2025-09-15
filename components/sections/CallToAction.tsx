import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="bg-green-600 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-sans font-bold uppercase text-white sm:text-4xl">
            Ready to Transform Your Mealtime?
          </h2>
          <p className="mt-4 text-xl text-green-100">
            Join thousands of satisfied customers who have discovered the perfect balance
            of convenience, quality, and flavor with KitchenWiz.
          </p>

          {/* Customer Testimonial */}
          <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-lg text-white italic">
              "KitchenWiz has completely changed our dinner routine. The quality is
              outstanding, and having chef-prepared meals ready in 15 minutes means more
              time with family."
            </blockquote>
            <cite className="block mt-2 text-green-200 font-medium">
              - Maria & Lars H., Stockholm
            </cite>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/already"
              className="inline-flex items-center px-8 py-4 bg-white text-green-600 font-bold rounded-md hover:bg-gray-100 transition-colors text-lg"
            >
              Start Your ALREADY Subscription
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/backup"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-md hover:bg-white hover:text-green-600 transition-colors text-lg"
            >
              Browse BACKUP Meals
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
