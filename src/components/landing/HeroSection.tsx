import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section id="home" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-primary">
              Navigate Your Career Path with Confidence
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0">
              AthinC is an AI-powered platform that provides Nigerian graduates with personalized career guidance, mentorship, and resources to bridge the gap between education and employment.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Sign Up for Free
              </Button>
              <Button size="lg" variant="outline">
                Try Demo
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative">
                <Image
                  src="https://placehold.co/500x500.png"
                  alt="AthinC Mascot"
                  width={500}
                  height={500}
                  className="rounded-full object-cover animate-float"
                  data-ai-hint="friendly robot mascot"
                  priority
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
