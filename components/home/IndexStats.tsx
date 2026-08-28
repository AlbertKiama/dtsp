import { StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "500+", label: "Clients Protected" },
  { value: "24/7", label: "Response Available" },
  { value: "100%", label: "Licensed & Compliant" },
];

export function IndexStats() {
  return (
    <section className="bg-secondary py-8 border-y border-border content-auto" aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">
        Company highlights
      </h2>
      <div className="container">
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StaggerItem key={stat.label} index={index}>
              <div className="text-center">
                <div className="font-display text-3xl sm:text-4xl font-bold text-accent">{stat.value}</div>
                <div className="text-sm text-foreground/80 mt-1">{stat.label}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
