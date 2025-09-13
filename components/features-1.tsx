import { Card, CardContent } from '@/components/ui/card';
import { Clock, Calendar, Leaf, ChefHat } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Features({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        '@container mx-auto max-w-6xl px-6 pb-8 lg:pb-16',
        'max-sm:bg-blue-50 max-sm:pt-6',
        className,
      )}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8">
        <Card className="group bg-card/50 shadow-zinc-950/5 max-sm:py-2">
          <CardContent className="max-sm:px-3">
            <div className="inline-flex sm:p-3 bg-primary/20 rounded-full">
              <ChefHat className="size-6 text-primary" aria-hidden />
            </div>
            <h3 className="mt-0 sm:mt-3 font-medium">Chef-Crafted Perfection</h3>
            <p className="text-sm">
              Each meal is designed and prepared by our expert chefs, ensuring the highest
              quality and freshness.
            </p>
          </CardContent>
        </Card>

        <Card className="group bg-card/50 shadow-zinc-950/5 max-sm:py-2">
          <CardContent className="max-sm:px-3">
            <div className="inline-flex sm:p-3 bg-primary/20 rounded-full">
              <Leaf className="size-6 text-primary" aria-hidden />
            </div>
            <h3 className="mt-0 sm:mt-3 font-medium">Real Ingredients, No Additives</h3>
            <p className="text-sm">
              Each meal is prepared with fresh, high-quality ingredients. No
              preservatives, ever.
            </p>
          </CardContent>
        </Card>

        <Card className="group bg-card/50 shadow-zinc-950/5 max-sm:py-2">
          <CardContent className="max-sm:px-3">
            <div className="inline-flex sm:p-3 bg-primary/20 rounded-full">
              <Clock className="size-6 text-primary" aria-hidden />
            </div>
            <h3 className="mt-0 sm:mt-3 font-medium">Ready in 15 Minutes</h3>
            <p className="text-sm">
              From the fridge to your table in minutes. We handle the hours of prep.
            </p>
          </CardContent>
        </Card>

        <Card className="group bg-card/50 shadow-zinc-950/5 max-sm:py-2">
          <CardContent className="max-sm:px-3">
            <div className="inline-flex sm:p-3 bg-primary/20 rounded-full">
              <Calendar className="size-6 text-primary" aria-hidden />
            </div>
            <h3 className="mt-0 sm:mt-3 font-medium">Ultimate Flexibility</h3>
            <p className="text-sm">
              No binding contracts. Pause your subscription or order on-demand anytime.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
