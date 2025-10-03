"use client"

import { Card } from "@/components/ui/card"
import { Upload } from "lucide-react"
import { useMemo, useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { db } from "@/lib/firebase"
import { doc, setDoc, serverTimestamp } from "firebase/firestore"

const documentTypes = [
  { id: "aadhaar", label: "Aadhaar Card", description: "Identity proof" },
  { id: "pan", label: "PAN Card", description: "Tax identification" },
  { id: "voter", label: "Voter ID", description: "Identity proof" },
]

export function UploadDocumentsPanel() {
  const { user } = useAuth() as any
  const [uploading, setUploading] = useState<string | null>(null)
  const [files, setFiles] = useState<Record<string, File | null>>({})
  const [responses, setResponses] = useState<Record<string, any>>({})
  const [verifying, setVerifying] = useState<Record<string, boolean>>({})
  const [verified, setVerified] = useState<Record<string, boolean>>({})

  const canVerify = useMemo(() => (id: string) => Boolean(files[id]) && !verifying[id], [files, verifying])

  const handleFileChange = (id: string, file: File | null) => {
    setFiles((prev) => ({ ...prev, [id]: file }))
    setResponses((prev) => ({ ...prev, [id]: null }))
  }

  const verifyDoc = async (id: string) => {
    const file = files[id]
    if (!file) return
    setVerifying((p) => ({ ...p, [id]: true }))
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("doc_type", id)

      const res = await fetch("http://127.0.0.1:8000/api/verify", { method: "POST", body: formData })
      const data = await res.json()
      setResponses((p) => ({ ...p, [id]: data }))

      if (data?.verified && user) {
        // Mark as verified in user's document
        const ref = doc(db, "users", user.uid)
        await setDoc(
          ref,
          {
            verifications: {
              [id]: {
                verified: true,
                userKycId: data.user_kyc_id ?? null,
                expiryDate: data.expiry_date ?? null,
                cloudUrl: data.cloud_url ?? null,
                updatedAt: serverTimestamp(),
              },
            },
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        )
        setVerified((p) => ({ ...p, [id]: true }))
      }
    } catch (e) {
      console.error(e)
      alert("Verification failed")
    } finally {
      setVerifying((p) => ({ ...p, [id]: false }))
    }
  }

  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Upload Documents</h2>
        <p className="text-muted-foreground">Upload your documents for verification</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {documentTypes.map((doc) => (
          <div key={doc.id} className="border-2 border-dashed border-border rounded-lg p-6 hover:border-primary transition-all duration-300">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-primary/10 flex items-center justify-center">
                {verifying[doc.id] ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-2 border-primary border-t-transparent" />
                ) : (
                  <Upload className="h-6 w-6 text-primary" />
                )}
              </div>
              <h3 className="font-semibold mb-1">{doc.label}</h3>
              <p className="text-sm text-muted-foreground mb-4">{doc.description}</p>
              <input
                type="file"
                onChange={(e) => handleFileChange(doc.id, e.target.files?.[0] || null)}
                className="block w-full text-sm"
              />
              <button
                onClick={() => verifyDoc(doc.id)}
                disabled={!canVerify(doc.id)}
                className={`mt-3 px-4 py-2 rounded text-white ${verified[doc.id] ? "bg-green-600" : "bg-primary"} disabled:opacity-50`}
              >
                {verified[doc.id] ? "Verified" : verifying[doc.id] ? "Verifying..." : "Verify"}
              </button>
            </div>

            {responses[doc.id] && (
              <div className="mt-4 bg-secondary/30 p-3 rounded text-sm">
                <div className="font-medium mb-1">Response</div>
                <div className="space-y-1">
                  <div><span className="text-muted-foreground">Verified:</span> {String(responses[doc.id].verified)}</div>
                  {responses[doc.id].user_kyc_id && (
                    <div><span className="text-muted-foreground">User KYC ID:</span> {responses[doc.id].user_kyc_id}</div>
                  )}
                  {responses[doc.id].expiry_date && (
                    <div><span className="text-muted-foreground">Expiry:</span> {responses[doc.id].expiry_date}</div>
                  )}
                  {responses[doc.id].cloud_url && (
                    <div className="truncate"><span className="text-muted-foreground">Cloud URL:</span> <a className="underline" href={responses[doc.id].cloud_url} target="_blank">{responses[doc.id].cloud_url}</a></div>
                  )}
                </div>
                {Array.isArray(responses[doc.id].logs) && (
                  <ul className="mt-2 list-disc list-inside text-xs text-muted-foreground">
                    {responses[doc.id].logs.map((l: any, i: number) => (<li key={i}>{String(l)}</li>))}
                  </ul>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}
