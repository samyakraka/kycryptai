import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Book, MessageCircle, Mail, Phone, FileText, Video, HelpCircle } from "lucide-react"
import Link from "next/link"

export default function HelpPage() {
  const categories = [
    {
      icon: Book,
      title: "Getting Started",
      description: "Learn the basics of KYCryptAI",
      articles: 12,
      href: "/docs/getting-started",
    },
    {
      icon: FileText,
      title: "Documentation",
      description: "Complete API reference and guides",
      articles: 45,
      href: "/docs",
    },
    {
      icon: Video,
      title: "Video Tutorials",
      description: "Step-by-step video guides",
      articles: 8,
      href: "/help/videos",
    },
    {
      icon: HelpCircle,
      title: "FAQ",
      description: "Frequently asked questions",
      articles: 24,
      href: "/faq",
    },
  ]

  const popularArticles = [
    "How to upload and verify documents",
    "Understanding confidence scores",
    "API integration guide",
    "Troubleshooting verification failures",
    "Security and privacy best practices",
    "Billing and pricing explained",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold text-balance">How can we help you?</h1>
            <p className="text-xl text-muted-foreground">Search our knowledge base or browse categories below</p>
          </div>

          {/* Search */}
          <Card className="border-border bg-card/50 backdrop-blur">
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search for help articles, guides, and more..." className="pl-12 h-14 text-lg" />
              </div>
            </CardContent>
          </Card>

          {/* Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <Link key={category.title} href={category.href}>
                  <Card className="border-border bg-card/50 backdrop-blur hover:bg-accent/5 transition-all hover:scale-105 cursor-pointer h-full">
                    <CardHeader>
                      <div className="p-3 rounded-lg bg-primary/10 w-fit mb-2">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle>{category.title}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{category.articles} articles</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>

          {/* Popular Articles */}
          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Popular Articles</CardTitle>
              <CardDescription>Most viewed help articles this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {popularArticles.map((article, i) => (
                  <Link
                    key={i}
                    href="#"
                    className="block p-3 border border-border rounded-lg hover:bg-accent/5 transition-colors"
                  >
                    <p className="font-medium">{article}</p>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card className="border-border bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur">
            <CardHeader>
              <CardTitle>Still need help?</CardTitle>
              <CardDescription>Our support team is here to assist you</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/contact">
                  <Button variant="outline" className="w-full h-auto py-4 flex flex-col gap-2 bg-transparent">
                    <MessageCircle className="h-6 w-6" />
                    <span className="font-medium">Live Chat</span>
                    <span className="text-xs text-muted-foreground">Available 24/7</span>
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="w-full h-auto py-4 flex flex-col gap-2 bg-transparent">
                    <Mail className="h-6 w-6" />
                    <span className="font-medium">Email Support</span>
                    <span className="text-xs text-muted-foreground">Response in 24h</span>
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="w-full h-auto py-4 flex flex-col gap-2 bg-transparent">
                    <Phone className="h-6 w-6" />
                    <span className="font-medium">Phone Support</span>
                    <span className="text-xs text-muted-foreground">Enterprise only</span>
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
