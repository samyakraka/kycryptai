import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DocsSidebar } from "@/components/docs/docs-sidebar"
import { DocsContent } from "@/components/docs/docs-content"

export default function DocsPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16 flex">
        <DocsSidebar />
        <main className="flex-1">
          <DocsContent />
        </main>
      </div>
      <Footer />
    </div>
  )
}
