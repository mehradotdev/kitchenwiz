import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function Testimonials() {
  return (
    <section className="py-16 md:py-32">
      <div className="mx-auto max-w-6xl space-y-8 px-6 md:space-y-16">
        <div className="relative z-10 mx-auto max-w-xl space-y-6 text-center md:space-y-12">
          <h2 className="text-4xl font-medium lg:text-5xl">
            Don't Just Take Our Word For It
          </h2>
          <p>
            With hundreds of delicious, stress-free meals served every month, here’s what
            our customers have to say.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-rows-2">
          <Card className="grid grid-rows-[auto_1fr] gap-8 sm:col-span-2 sm:p-6 lg:row-span-2 self-center">
            {/* <CardHeader>
              <img
                className="h-6 w-fit dark:invert"
                src="https://html.tailus.io/blocks/customers/nike.svg"
                alt="Nike Logo"
                height="24"
                width="auto"
              />
            </CardHeader> */}
            <CardContent>
              <blockquote className="grid h-full grid-rows-[1fr_auto] gap-6">
                <p className="text-xl font-medium">
                  <cite>
                    "After long days at work, deciding what to cook was our biggest chore.
                    KitchenWiz solved that completely. We use the ALREADY subscription for
                    incredible, planned meals during the week, and having BACKUP in the
                    freezer is our secret weapon against ordering expensive takeout on
                    chaotic nights. We're eating better and finally enjoying our evenings
                    together."
                  </cite>
                </p>

                <div className="grid grid-cols-[auto_1fr] items-center gap-3">
                  <Avatar className="size-12">
                    <AvatarImage
                      src="https://tailus.io/images/reviews/shekinah.webp"
                      alt="Shekinah Tshiokufila"
                      height="400"
                      width="400"
                      loading="lazy"
                    />
                    <AvatarFallback>AK</AvatarFallback>
                  </Avatar>

                  <div>
                    <span className="text-sm font-medium">Anna Kendricks</span>
                    <span className="text-muted-foreground block text-sm">
                      Gothenburg
                    </span>
                  </div>
                </div>
              </blockquote>
            </CardContent>
          </Card>
          <Card className="md:col-span-2">
            <CardContent className="h-full pt-6">
              <blockquote className="grid h-full grid-rows-[1fr_auto] gap-6">
                <p className="text-xl font-medium">
                  <cite>
                    "KitchenWiz has been a lifesaver. I can get a healthy, delicious
                    dinner on the table that the whole family loves, even on the most
                    chaotic days. It's the one thing I don't have to worry about anymore."
                  </cite>
                </p>

                <div className="grid grid-cols-[auto_1fr] items-center gap-3">
                  <Avatar className="size-12">
                    <AvatarImage
                      src="https://tailus.io/images/reviews/jonathan.webp"
                      alt="Jonathan Yombo"
                      height="400"
                      width="400"
                      loading="lazy"
                    />
                    <AvatarFallback>JY</AvatarFallback>
                  </Avatar>
                  <div>
                    <cite className="text-sm font-medium">Jonathan Yombo</cite>
                    <span className="text-muted-foreground block text-sm">Billdal</span>
                  </div>
                </div>
              </blockquote>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="h-full pt-6">
              <blockquote className="grid h-full grid-rows-[1fr_auto] gap-6">
                <p>
                  <cite>
                    "The quality is simply unmatched. It's like having a private chef.
                    We're eating better than ever and have our evenings back. A truly
                    wonderful service."
                  </cite>
                </p>

                <div className="grid items-center gap-3 [grid-template-columns:auto_1fr]">
                  <Avatar className="size-12">
                    <AvatarImage
                      src="https://tailus.io/images/reviews/yucel.webp"
                      alt="Yucel Faruksahan"
                      height="400"
                      width="400"
                      loading="lazy"
                    />
                    <AvatarFallback>SE</AvatarFallback>
                  </Avatar>
                  <div>
                    <cite className="text-sm font-medium">Sofia Edström</cite>
                    <span className="text-muted-foreground block text-sm">Stockholm</span>
                  </div>
                </div>
              </blockquote>
            </CardContent>
          </Card>
          <Card className="card variant-mixed">
            <CardContent className="h-full pt-6">
              <blockquote className="grid h-full grid-rows-[1fr_auto] gap-6">
                <p>
                  <cite>
                    "I was skeptical about frozen meals, but BACKUP is on another level.
                    You can taste the quality and the fact that it's made from scratch. My
                    freezer is never without them now."
                  </cite>
                </p>

                <div className="grid grid-cols-[auto_1fr] gap-3">
                  <Avatar className="size-12">
                    <AvatarImage
                      src="https://tailus.io/images/reviews/rodrigo.webp"
                      alt="Rodrigo Aguilar"
                      height="400"
                      width="400"
                      loading="lazy"
                    />
                    <AvatarFallback>MB</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">Mikael Bergendorff</p>
                    <span className="text-muted-foreground block text-sm">
                      Gothenburg
                    </span>
                  </div>
                </div>
              </blockquote>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
