export function FeatureCards() {
  const features = [
    {
      title: "Complete HR Oplossingen",
      description:
        "Van recruitment tot payroll, wij bieden alles wat u nodig heeft voor uw HR-beheer op één plek.",
    },
    {
      title: "Expert Advies",
      description:
        "Ons team van HR-experts staat klaar om u te helpen met advies op maat voor uw organisatie.",
    },
    {
      title: "Moderne Technologie",
      description:
        "Gebruik de nieuwste HR-tools en software om uw processen te stroomlijnen en efficiëntie te verhogen.",
    },
  ];

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

