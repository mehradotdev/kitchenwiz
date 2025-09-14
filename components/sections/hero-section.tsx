import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { TextEffect } from '@/components/ui/text-effect';
import { AnimatedGroup } from '@/components/ui/animated-group';
import { HeroHeader } from '../layout/header';
import { Variants } from 'motion';
import { cn } from '@/lib/utils';
import { Highlighter } from '@/components/magicui/highlighter';
import { Typewriter } from '@/components/ui/typewriter';
import Features from '@/components/sections/features-1';

const transitionVariants: { item: Variants } = {
  item: {
    hidden: {
      opacity: 0,
      filter: 'blur(12px)',
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: {
        type: 'spring',
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
};

export default function HeroSection() {
  return (
    <>
      <HeroHeader />
      <main
        className={cn(
          // Default: full bleed (mobile → desktop up to 1440px)
          'relative w-full',
          // Wide screens: floating card mode
          '2xl:max-w-[1536px] 2xl:mx-auto',
        )}
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50"></div>
        {/* Background photo with mask */}
        <div
          className={cn(
            "absolute inset-0 bg-[url('/hero-bg-super-finale-2.jpg')] bg-cover bg-center",
            "sm:bg-[url('/hero-bg-final-new.jpg')] sm:bg-cover sm:bg-top",
            'mask-b-from-85%',
          )}
        ></div>

        {/* Content */}
        <div className="relative">
          <section className="relative pt-24 md:pt-48 xl:pt-52">
            <div className="mx-auto max-w-7xl px-6 text-center">
              <h1
                className={cn(
                  'mx-auto mt-0 max-w-4xl text-balance',
                  'max-md:font-semibold',
                  'text-3xl sm:text-5xl md:text-7xl xl:text-[5.25rem]',
                )}
              >
                As{' '}
                <Highlighter
                  action="underline"
                  strokeWidth={5}
                  animationDuration={1500}
                  animate={true}
                  iterations={3}
                  color="#FF9800"
                >
                  Good
                </Highlighter>{' '}
                as
              </h1>
              <h2
                className={cn(
                  'mx-auto mt-2 max-w-4xl text-balance text-xl sm:text-3xl',
                  'max-md:font-semibold md:text-5xl lg:mt-6 xl:text-[3.25rem]',
                )}
              >
                <Typewriter
                  delay={1}
                  baseText=""
                  texts={[
                    'Done.',
                    'Ready in 15 minutes.',
                    'Homemade.',
                    // 'Finished before you even start.',
                    'Reclaiming your weeknights.',
                    // "That 'dinner is handled' feeling.",
                    'No more excuses.',
                    // 'Your mother-in-law thinks you cook.',
                  ]}
                />
              </h2>
              <TextEffect
                per="line"
                preset="fade-in-blur"
                speedSegment={0.3}
                delay={0.5}
                as="p"
                className={cn(
                  'mx-auto mt-2 max-w-2xl text-balance text-base',
                  'sm:mt-8 sm:text-xl',
                  'max-sm:bg-card/55 max-sm:rounded-xl max-sm:font-medium max-sm:mt-5',
                )}
              >
                Premium chef-prepared meal solutions created with the finest ingredients.
                No additives, no preservatives - just authentic flavors that bring joy to
                your dining table.
              </TextEffect>
              <AnimatedGroup
                variants={{
                  container: {
                    visible: {
                      transition: {
                        staggerChildren: 0.05,
                        delayChildren: 0.75,
                      },
                    },
                  },
                  ...transitionVariants,
                }}
                className="mt-6 flex flex-row items-center justify-center gap-2 sm:flex-row"
              >
                <Button
                  asChild
                  size="lg"
                  className="max-sm:h-8 max-sm:px-3 max-sm:text-sm rounded-xl"
                >
                  <Link href="#link">
                    <span className="text-nowrap">Try ALREADY Meal Kits</span>
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="rounded-xl px-5 text-base max-sm:h-8 max-sm:px-3 max-sm:text-sm"
                >
                  <Link href="#link">
                    <span className="text-nowrap">Explore BACKUP Meals</span>
                  </Link>
                </Button>
              </AnimatedGroup>
            </div>

            {/* Blank space component to align background image with UI */}
            <div className="h-60 mt-0 sm:h-72 sm:mt-4 md:h-120 md:mt-12 lg:mt-52 xl:mt-68 2xl:mt-68"></div>
          </section>

          <Features className="hidden sm:flex" />
        </div>
      </main>
    </>
  );
}
