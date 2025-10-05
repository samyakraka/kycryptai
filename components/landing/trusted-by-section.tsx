export function TrustedBySection() {
  const companies = [
    { name: "TechHire Solutions", logo: "THS" },
    { name: "TheRojgaar", logo: "TR" },
    { name: "Delhi University", logo: "DU" },
    { name: "MakeMyTrip", logo: "MMT" },
    { name: "Apollo Hospitals", logo: "AH" },
    { name: "Teach for India", logo: "TFI" },
  ];

  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by Leading Institutions
          </h2>
          <p className="text-muted-foreground">
            Join the growing network of companies using KYCryptAI for secure,
            instant verifications
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 rounded-lg bg-card/50 border border-border/30 hover:border-primary/50 transition-all duration-300"
            >
              <div className="text-2xl font-bold text-muted-foreground/50 hover:text-primary/70 transition-colors">
                {company.logo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
