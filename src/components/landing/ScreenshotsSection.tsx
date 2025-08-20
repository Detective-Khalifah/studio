"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const screenshots = [
  { src: "https://placehold.co/1200x800.png", alt: "AthinC Dashboard", hint: "app dashboard" },
  { src: "https://placehold.co/1200x800.png", alt: "Career Path Visualization", hint: "career path" },
  { src: "https://placehold.co/1200x800.png", alt: "Internship Listings", hint: "job listings" },
  { src: "https://placehold.co/1200x800.png", alt: "Mentorship Chat", hint: "mentor chat" },
];

export function ScreenshotsSection() {
  return (
    <section className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            See AthinC in Action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore our intuitive and powerful interface designed to make your career journey seamless and insightful.
          </p>
        </div>
        <div className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {screenshots.map((screenshot, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-1">
                    <Card className="overflow-hidden shadow-lg">
                      <CardContent className="flex aspect-[4/3] items-center justify-center p-0">
                        <Image
                          src={screenshot.src}
                          alt={screenshot.alt}
                          width={1200}
                          height={800}
                          className="object-cover w-full h-full"
                          data-ai-hint={screenshot.hint}
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
