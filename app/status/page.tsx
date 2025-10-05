import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle, Clock } from "lucide-react";

export default function StatusPage() {
  const services = [
    { name: "API", status: "operational", uptime: "99.99%" },
    { name: "Document Verification", status: "operational", uptime: "99.98%" },
    { name: "Audit Trail System", status: "operational", uptime: "99.97%" },
    { name: "Fraud Detection AI", status: "operational", uptime: "99.99%" },
    { name: "Webhooks", status: "operational", uptime: "99.96%" },
    { name: "Dashboard", status: "operational", uptime: "99.99%" },
  ];

  const incidents = [
    {
      date: "Jan 20, 2025",
      title: "Increased API Latency",
      status: "resolved",
      description:
        "We experienced increased API response times due to high traffic. Issue was resolved by scaling infrastructure.",
      duration: "45 minutes",
    },
    {
      date: "Jan 15, 2025",
      title: "Scheduled Maintenance",
      status: "completed",
      description:
        "Scheduled maintenance to upgrade database infrastructure. All services remained available.",
      duration: "2 hours",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "degraded":
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      default:
        return <Clock className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "resolved":
      case "completed":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      default:
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <Badge className="bg-green-500/10 text-green-500 border-green-500/20 text-lg px-4 py-2">
              <CheckCircle className="h-4 w-4 mr-2" />
              All Systems Operational
            </Badge>
            <h1 className="text-5xl font-bold text-balance">System Status</h1>
            <p className="text-xl text-muted-foreground">
              Real-time status of KYCryptAI services
            </p>
          </div>

          {/* Current Status */}
          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Current Status</CardTitle>
              <CardDescription>
                All services are running smoothly
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {services.map((service) => (
                  <div
                    key={service.name}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      {getStatusIcon(service.status)}
                      <span className="font-medium">{service.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">
                        {service.uptime} uptime
                      </span>
                      <Badge
                        variant="outline"
                        className={getStatusColor(service.status)}
                      >
                        Operational
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Uptime */}
          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>30-Day Uptime</CardTitle>
              <CardDescription>
                Average uptime across all services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-bold">99.98%</span>
                  <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                    Excellent
                  </Badge>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500"
                    style={{ width: "99.98%" }}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Our services have been operational 99.98% of the time over the
                  last 30 days
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Incident History */}
          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Incident History</CardTitle>
              <CardDescription>
                Recent incidents and maintenance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {incidents.map((incident, i) => (
                  <div
                    key={i}
                    className="p-4 border border-border rounded-lg space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge
                          variant="outline"
                          className={getStatusColor(incident.status)}
                        >
                          {incident.status}
                        </Badge>
                        <span className="font-medium">{incident.title}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {incident.date}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {incident.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Duration: {incident.duration}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Subscribe */}
          <Card className="border-border bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur">
            <CardHeader>
              <CardTitle>Get Status Updates</CardTitle>
              <CardDescription>
                Subscribe to receive notifications about incidents and
                maintenance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
