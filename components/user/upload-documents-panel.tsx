"use client"

import { Card } from "@/components/ui/card"
import { Upload } from "lucide-react"
import { useState } from "react"

const documentTypes = [
  { id: "aadhaar", label: "Aadhaar Card", description: "Identity proof" },
  { id: "pan", label: "PAN Card", description: "Tax identification" },
  { id: "utility", label: "Utility Bill", description: "Address proof" },
]

export function UploadDocumentsPanel() {
  const [uploading, setUploading] = useState<string | null>(null)

  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Upload Documents</h2>
        <p className="text-muted-foreground">Upload your documents for verification</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {documentTypes.map((doc) => (
          <div
            key={doc.id}
            className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-all duration-300 cursor-pointer group"
            onClick={() => setUploading(doc.id)}
          >
            <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              {uploading === doc.id ? (
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-primary border-t-transparent" />
              ) : (
                <Upload className="h-6 w-6 text-primary" />
              )}
            </div>
            <h3 className="font-semibold mb-1">{doc.label}</h3>
            <p className="text-sm text-muted-foreground">{doc.description}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
