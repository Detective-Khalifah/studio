import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const solutionPoints = [
  "Personalized roadmaps",
  "Data-driven insights",
  "Mentorship connections",
  "Skill gap analysis",
];

export function SolutionSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="mb-4 inline-flex items-center rounded-lg bg-accent/20 px-3 py-1 text-sm font-medium text-accent-foreground">
              The Solution
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Your Personal Career Co-pilot
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              AthinC leverages artificial intelligence to provide a clear, actionable, and personalized path from where you are to where you want to be. We cut through the noise, offering you tailored guidance every step of the way.
            </p>
            <ul className="mt-6 space-y-4">
              {solutionPoints.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent" />
                  <span className="text-lg text-foreground">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button size="lg">Get Started</Button>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
             <Image
                src="https://placehold.co/600x600.png"
                alt="Illustration of a clear path"
                width={600}
                height={600}
                className="rounded-xl object-cover shadow-2xl"
                data-ai-hint="data visualization"
              />
          </div>
        </div>
      </div>
    </section>
  );
}
