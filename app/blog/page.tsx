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
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BlogPage() {
  const posts = [
    {
      title: "The Future of KYC: Advanced AI Technology",
      excerpt:
        "Explore how artificial intelligence is revolutionizing identity verification and fraud detection in the financial sector.",
      category: "Technology",
      date: "Jan 22, 2025",
      readTime: "5 min read",
      image: "/ai-blockchain-technology.jpg",
    },
    {
      title: "Best Practices for Document Verification",
      excerpt:
        "Learn the essential best practices for implementing secure and efficient document verification processes in your organization.",
      category: "Guide",
      date: "Jan 18, 2025",
      readTime: "8 min read",
      image: "/document-verification-security.jpg",
    },
    {
      title: "Understanding Confidence Scores in KYC",
      excerpt:
        "A deep dive into how confidence scores work and how to interpret them for better decision-making in your verification workflows.",
      category: "Education",
      date: "Jan 15, 2025",
      readTime: "6 min read",
      image: "/data-analytics-dashboard.png",
    },
    {
      title: "Fraud Detection: Common Patterns and Prevention",
      excerpt:
        "Discover the most common fraud patterns in document verification and learn how to prevent them with AI-powered detection.",
      category: "Security",
      date: "Jan 10, 2025",
      readTime: "7 min read",
      image: "/cybersecurity-fraud-detection.jpg",
    },
    {
      title: "API Integration Guide: Getting Started",
      excerpt:
        "Step-by-step guide to integrating KYCryptAI into your application with code examples and best practices.",
      category: "Developer",
      date: "Jan 5, 2025",
      readTime: "10 min read",
      image: "/api-code-integration.jpg",
    },
    {
      title: "Compliance and Regulatory Updates 2025",
      excerpt:
        "Stay informed about the latest KYC compliance requirements and regulatory changes affecting the industry.",
      category: "Compliance",
      date: "Jan 1, 2025",
      readTime: "6 min read",
      image: "/legal-compliance-documents.jpg",
    },
  ];

  const categories = [
    "All",
    "Technology",
    "Guide",
    "Education",
    "Security",
    "Developer",
    "Compliance",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold text-balance">
              Blog & Resources
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Insights, guides, and updates from the KYCryptAI team
            </p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Badge
                key={category}
                variant="outline"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
              >
                {category}
              </Badge>
            ))}
          </div>

          {/* Featured Post */}
          <Card className="border-border bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="aspect-video md:aspect-auto relative">
                <img
                  src={posts[0].image || "/placeholder.svg"}
                  alt={posts[0].title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <CardHeader className="flex flex-col justify-center">
                <Badge className="w-fit mb-2 bg-primary/20 text-primary border-primary/30">
                  Featured
                </Badge>
                <CardTitle className="text-3xl mb-4">
                  {posts[0].title}
                </CardTitle>
                <CardDescription className="text-base mb-4">
                  {posts[0].excerpt}
                </CardDescription>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {posts[0].date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {posts[0].readTime}
                  </span>
                </div>
                <Link
                  href="#"
                  className="text-primary hover:underline flex items-center gap-2 font-medium"
                >
                  Read More <ArrowRight className="h-4 w-4" />
                </Link>
              </CardHeader>
            </div>
          </Card>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(1).map((post, i) => (
              <Link key={i} href="#">
                <Card className="border-border bg-card/50 backdrop-blur hover:bg-accent/5 transition-all hover:scale-105 cursor-pointer h-full overflow-hidden">
                  <div className="aspect-video relative">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2">
                      {post.category}
                    </Badge>
                    <CardTitle className="text-xl line-clamp-2">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Newsletter */}
          <Card className="border-border bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">
                Subscribe to Our Newsletter
              </CardTitle>
              <CardDescription>
                Get the latest updates, guides, and insights delivered to your
                inbox
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap">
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
