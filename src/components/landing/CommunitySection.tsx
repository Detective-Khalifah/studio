import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, ShieldCheck } from "lucide-react";

const values = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Collaboration",
    description: "We foster a supportive community where users can connect, share experiences, and grow together.",
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: "Growth",
    description: "We are committed to continuous learning and development, empowering our users to reach their full potential.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Integrity",
    description: "We operate with transparency and honesty, ensuring our guidance is unbiased and in the best interest of our users.",
  },
];

export function CommunitySection() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Vision & Mission
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            At AthinC, our vision is to eliminate career uncertainty for graduates across Africa. We are on a mission to empower every student with the clarity, tools, and connections needed to build a successful and fulfilling career path.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {values.map((value) => (
            <Card key={value.title} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                  {value.icon}
                </div>
                <CardTitle className="mt-4">{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
