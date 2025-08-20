import { Card, CardContent, CardTitle } from "@/components/ui/card";

const stats = [
  { value: "73%", label: "of graduates feel uncertain about their career path." },
  { value: "6/10", label: "graduates are underemployed or in jobs unrelated to their field." },
  { value: "45%", label: "believe their university education didn't prepare them for the job market." },
];

export function ProblemSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The Challenge Facing Graduates
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            In Nigeria, a university degree no longer guarantees a straightforward path to a successful career. Graduates face immense pressure and uncertainty in a competitive and rapidly evolving job market.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center bg-card shadow-lg p-6">
              <CardTitle className="text-5xl font-bold text-accent">{stat.value}</CardTitle>
              <CardContent className="pt-4">
                <p className="text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
