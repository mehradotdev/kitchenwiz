import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function ContentSection() {
  return (
    <section className="relative py-8 lg:py-16">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(35,41%,63%)] to-transparent"></div>
      {/* Background photo with mask */}
      <div className="absolute inset-0 bg-[url('/kitchenwiz-bg.jpg')] bg-cover bg-center mask-t-from-65%"></div>

      <div className="relative mx-auto max-w-6xl px-6 space-y-8 md:space-y-16">
        <div className="mx-auto max-w-xl space-y-6 text-center md:space-y-8">
          <h2 className="text-balance font-medium text-3xl sm:text-5xl">
            Two Ways to Enjoy a Perfect Dinner
          </h2>
          <p className="text-base sm:text-lg font-medium">
            Whether you enjoy the consistency of a planned weekly menu or the freedom of a
            chef-prepared meal on demand. We've got you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* ALREADY */}
          <Card className="gap-0 p-0 hover:shadow-2xl hover:bg-card/80">
            <CardHeader className="p-0">
              <Image
                src="https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="ALREADY meal kit components - beautifully prepped ingredients"
                className="w-full h-80 object-cover rounded-t-xl"
                width={1280}
                height={720}
              />
            </CardHeader>
            <CardContent className="p-4 sm:p-8">
              <h3 className="text-2xl font-bold uppercase mb-6">
                ALREADY - The Weekly Meal Kit, Reimagined
              </h3>
              <p className="text-foreground/90 mb-8 text-base sm:text-lg">
                Get three nearly-finished, chef-prepared meals delivered weekly. Perfect
                for creating a routine of delicious, stress-free weeknight dinners.
              </p>
              <Link
                href="/already"
                className={cn(
                  'inline-flex items-center px-8 py-3 bg-primary text-primary-foreground',
                  'font-bold rounded-md hover:bg-primary/90 transition-colors text-lg',
                  'max-sm:h-8 max-sm:px-3 max-sm:text-sm',
                )}
              >
                Explore ALREADY
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </CardContent>
          </Card>

          {/* BACKUP */}
          <Card className="gap-0 p-0 hover:shadow-2xl hover:bg-card/80">
            <CardHeader className="p-0">
              <Image
                src="/kw-backup-frozen.jpg"
                alt="BACKUP premium frozen meal with finished plated dish"
                className="w-full h-80 object-cover rounded-t-xl"
                width={1280}
                height={720}
              />
            </CardHeader>
            <CardContent className="p-4 sm:p-8">
              <h3 className="text-2xl font-bold uppercase mb-6">
                BACKUP - Premium Frozen Meals
              </h3>
              <p className="text-foreground/90 mb-8 text-base sm:text-lg">
                Stock your freezer with our chef-cooked meals. The ultimate solution for
                those busy nights when you need a high-quality dinner without any
                planning.
              </p>
              <Link
                href="/backup"
                className={cn(
                  'inline-flex items-center px-8 py-3 bg-secondary text-secondary-foreground',
                  'font-bold rounded-md hover:bg-secondary/70 transition-colors text-lg',
                  'max-sm:h-8 max-sm:px-3 max-sm:text-sm',
                )}
              >
                Shop BACKUP
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
