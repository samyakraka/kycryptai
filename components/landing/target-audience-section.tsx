import { Card } from "@/components/ui/card";
import {
  Building2,
  Users,
  GraduationCap,
  Plane,
  Heart,
  HandHeart,
} from "lucide-react";

const audiences = [
  {
    icon: Building2,
    title: "HRs & Employers",
    description: "Employee onboarding & background checks",
  },
  {
    icon: Users,
    title: "Gig Platforms",
    description: "Worker identity verification (e.g., TheRojgaar, Upwork)",
  },
  {
    icon: GraduationCap,
    title: "Colleges",
    description: "Student onboarding during enrollment",
  },
  {
    icon: Plane,
    title: "Travel & Hospitality",
    description: "Guest ID verification",
  },
  {
    icon: Heart,
    title: "Healthcare",
    description: "Private hospital patient verification",
  },
  {
    icon: HandHeart,
    title: "NGOs",
    description: "Beneficiary identification",
  },
];

export function TargetAudienceSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Who We're Building For
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Private-sector institutions that need secure identity verification
            without storing user data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {audiences.map((audience, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <audience.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{audience.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {audience.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card/50 border-border/50">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-semibold">Two-Sided Platform</h3>
              <div className="grid md:grid-cols-2 gap-8 pt-4">
                <div className="space-y-2">
                  <h4 className="text-lg font-medium text-primary">
                    Primary Customers
                  </h4>
                  <p className="text-muted-foreground">
                    Institutions that need reliable KYC
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-medium text-primary">
                    End Users
                  </h4>
                  <p className="text-muted-foreground">
                    Individuals wanting one trusted digital KYC identity
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
