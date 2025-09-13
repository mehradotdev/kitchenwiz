import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Clock, Calendar, Leaf, ChefHat } from 'lucide-react';
import { ReactNode } from 'react';

export default function Features() {
  return (
    <section className="bg-zinc-50 dark:bg-transparent">
      <div className="@container mx-auto max-w-6xl px-6 mb-8 lg:mb-16">
        {/* <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
            Built to cover your needs
          </h2>
          <p className="mt-4">
            Libero sapiente aliquam quibusdam aspernatur, praesentium iusto repellendus.
          </p>
        </div> */}
        <div className="@min-xl:max-w-full @min-4xl:grid-cols-4 @min-xl:grid-cols-2 mx-auto mt-8 grid max-w-sm gap-6 *:text-center md:mt-16">
          <Card className="group shadow-zinc-950/5">
            <CardHeader className="pb-3">
              <CardDecorator>
                <ChefHat className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium">Chef-Crafted Perfection</h3>
            </CardHeader>

            <CardContent>
              <p className="text-sm">
                Each meal is designed and prepared by our expert chefs, ensuring the
                highest quality and freshness.
              </p>
            </CardContent>
          </Card>

          <Card className="group shadow-zinc-950/5">
            <CardHeader className="pb-3">
              <CardDecorator>
                <Leaf className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium">Real Ingredients, No Additives</h3>
            </CardHeader>

            <CardContent>
              <p className="mt-3 text-sm">
                Each meal is prepared with fresh, high-quality ingredients. No
                preservatives, ever.
              </p>
            </CardContent>
          </Card>

          <Card className="group shadow-zinc-950/5">
            <CardHeader className="pb-3">
              <CardDecorator>
                <Clock className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium">Ready in 15 Minutes</h3>
            </CardHeader>

            <CardContent>
              <p className="mt-3 text-sm">
                From the fridge to your table in minutes. We handle the hours of prep.
              </p>
            </CardContent>
          </Card>

          <Card className="group shadow-zinc-950/5">
            <CardHeader className="pb-3">
              <CardDecorator>
                <Calendar className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium">Ultimate Flexibility</h3>
            </CardHeader>

            <CardContent>
              <p className="mt-3 text-sm">
                No binding contracts. Pause your subscription or order on-demand anytime.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

const CardDecorator = ({ children }: { children: ReactNode }) => (
  <div className="mask-radial-from-40% mask-radial-to-60% relative mx-auto size-36 duration-200 [--color-border:color-mix(in_oklab,var(--color-zinc-950)10%,transparent)] group-hover:[--color-border:color-mix(in_oklab,var(--color-zinc-950)20%,transparent)] dark:[--color-border:color-mix(in_oklab,var(--color-white)15%,transparent)] dark:group-hover:[--color-border:color-mix(in_oklab,var(--color-white)20%,transparent)]">
    <div
      aria-hidden
      className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:24px_24px] dark:opacity-50"
    />

    <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-l border-t">
      {children}
    </div>
  </div>
);
