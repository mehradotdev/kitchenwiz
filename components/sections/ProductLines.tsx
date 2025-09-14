import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ArrowRight, Clock, Snowflake } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function ProductLines() {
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
          <Card className="gap-0 p-0 hover:shadow-2xl">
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
              <div className="flex items-center mb-4">
                <Clock className="h-6 w-6 text-primary mr-2" />
                <span className="text-sm font-medium text-primary uppercase tracking-wide">
                  15-Min Assembly
                </span>
              </div>
              <h3 className="text-2xl font-bold uppercase mb-4">ALREADY - Meal Kits</h3>
              <p className="text-foreground/90 mb-6 text-base sm:text-lg">
                Our flagship weekly subscription featuring chef-prepared meal kits. All
                ingredients are pre-chopped, pre-cooked, and perfectly portioned. You
                simply do the final 15-minute assembly and heating.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>3 meals
                  per week for 2-4 people
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Gluten, shellfish, and nut allergy options
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Flexitarian menu available
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Pause or cancel anytime
                </li>
              </ul>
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
          <Card className="gap-0 p-0 hover:shadow-2xl">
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
              <div className="flex items-center mb-4">
                <Snowflake className="h-6 w-6 text-amber-700 mr-2" />
                <span className="text-sm font-medium text-amber-700 uppercase tracking-wide">
                  Premium Frozen
                </span>
              </div>
              <h3 className="text-2xl font-bold uppercase mb-4">BACKUP - Frozen Meals</h3>
              <p className="text-foreground/90 text-base sm:text-lg mb-6">
                Professionally prepared, premium frozen meals that redefine convenience.
                Each meal serves 2-3 people and is crafted without preservatives - we use
                freezing for quality, not as a compromise.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-700 rounded-full mr-3"></span>
                  2-3 servings per container
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-700 rounded-full mr-3"></span>
                  No preservatives or additives
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-700 rounded-full mr-3"></span>
                  Ready in minutes from frozen
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-700 rounded-full mr-3"></span>
                  129-159 SEK per meal
                </li>
              </ul>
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
