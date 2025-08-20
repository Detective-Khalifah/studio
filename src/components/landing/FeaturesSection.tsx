import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Compass, LayoutDashboard, Briefcase, GitBranch } from "lucide-react";

const features = [
  {
    icon: <Compass className="h-8 w-8" />,
    title: "AI-Powered Career Guidance",
    description: "Receive personalized career recommendations based on your skills, interests, and academic background.",
  },
  {
    icon: <LayoutDashboard className="h-8 w-8" />,
    title: "Progress Dashboard",
    description: "Track your career readiness, skill development, and application progress all in one place.",
  },
  {
    icon: <Briefcase className="h-8 w-8" />,
    title: "Internship Exploration",
    description: "Discover and apply for relevant internships to gain hands-on experience and build your professional network.",
  },
  {
    icon: <GitBranch className="h-8 w-8" />,
    title: "Career Path Pivoting",
    description: "Explore alternative career paths and get guidance on the skills needed to make a successful transition.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything You Need to Succeed
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            AthinC provides a comprehensive suite of tools designed to guide you from graduation to your dream career.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="text-accent">{feature.icon}</div>
                <CardTitle className="pt-2">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
