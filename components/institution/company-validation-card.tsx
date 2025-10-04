"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Building2, Globe, Linkedin } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { useEffect, useMemo, useState } from "react"
import { db } from "@/lib/firebase"
import { doc, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore"

export function CompanyValidationCard() {
  const { user } = useAuth() as any
  const [inst, setInst] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)
  const [verifying, setVerifying] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!user) return
    const ref = doc(db, "institutions", user.uid)
    const unsub = onSnapshot(ref, (snap) => {
      setInst(snap.data() || null)
      setLoading(false)
    })
    return () => unsub()
  }, [user])

  const companyId = (inst?.companyId || inst?.instituteId) as string | undefined
  const gstNumber = inst?.gstNumber as string | undefined
  const linkedinUrl = inst?.linkedinUrl as string | undefined
  const companyWebsite = inst?.companyWebsite as string | undefined

  const ver = inst?.verifications || {}

  const items = [
    { key: "companyId", label: "Company ID", value: companyId, icon: Building2, verified: !!ver.companyId },
    { key: "name", label: "Company Name", value: inst?.name, icon: Building2, verified: !!ver.name },
    { key: "gstNumber", label: "GST Number", value: gstNumber, icon: Building2, verified: !!ver.gstNumber },
    { key: "linkedinUrl", label: "LinkedIn Profile", value: linkedinUrl, icon: Linkedin, verified: !!ver.linkedinUrl },
    { key: "companyWebsite", label: "Company Website", value: companyWebsite, icon: Globe, verified: !!ver.companyWebsite },
  ]

  const overallVerified = useMemo(() => {
    const subset = items.filter((i) => i.value != null)
    return subset.length > 0 && subset.every((i) => i.verified)
  }, [items])

  const handleVerify = async (key: string) => {
    if (!user) return
    
    setVerifying(key)
    setError(null)
    
    try {
      // Prepare form data for the API call
      const formData = new FormData()
      formData.append('verification_type', key)
      
      // Always include company ID for verification
      if (!companyId) {
        setError('Company ID is required for verification')
        setVerifying(null)
        return
      }
      formData.append('company_id', companyId)
      
      // Add the specific field value based on the key
      if (key === 'companyId') {
        formData.append('company_id', companyId)
      } else if (key === 'name' && inst?.name) {
        formData.append('company_name', inst.name)
      } else if (key === 'gstNumber' && gstNumber) {
        formData.append('gst_number', gstNumber)
      } else if (key === 'linkedinUrl' && linkedinUrl) {
        formData.append('linkedin_url', linkedinUrl)
      } else if (key === 'companyWebsite' && companyWebsite) {
        formData.append('company_website', companyWebsite)
      } else {
        setError('No value found for verification')
        setVerifying(null)
        return
      }
      
      // Call the verification API
      const response = await fetch('http://localhost:8000/api/verify-company', {
        method: 'POST',
        body: formData
      })
      
      const result = await response.json()
      
      if (result.verified) {
        // If verification is successful, update Firebase
        const ref = doc(db, "institutions", user.uid)
        await setDoc(
          ref,
          { verifications: { ...(inst?.verifications || {}), [key]: true, updatedAt: serverTimestamp() }, updatedAt: serverTimestamp() },
          { merge: true }
        )
        console.log('Verification successful:', result.message)
      } else {
        setError(result.message || 'Verification failed')
      }
    } catch (error) {
      console.error('Error during verification:', error)
      setError('Network error during verification')
    } finally {
      setVerifying(null)
    }
  }

  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Company Validation</h2>
        <Badge className={overallVerified ? "bg-success/10 text-success border-success/20" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"}>
          <CheckCircle className="h-3 w-3 mr-1" />
          {overallVerified ? "Verified" : "Partial"}
        </Badge>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {loading ? (
          <div className="text-sm text-muted-foreground">Loading company details…</div>
        ) : items.filter((i) => i.value != null).length === 0 ? (
          <div className="text-sm text-muted-foreground">No company details found for this account.</div>
        ) : (
          items.filter((i) => i.value != null).map((item, index) => {
            const Icon = item.icon
            const isVerified = Boolean(item.verified)
            return (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-muted-foreground break-all">{item.value}</p>
                  </div>
                </div>
                {isVerified ? (
                  <Badge variant="secondary" className="bg-success/10 text-success">Verified</Badge>
                ) : (
                  <button
                    onClick={() => handleVerify(item.key)}
                    disabled={verifying === item.key}
                    className="px-3 py-1 rounded-md border border-border text-sm hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {verifying === item.key ? 'Verifying...' : 'Verify'}
                  </button>
                )}
              </div>
            )
          })
        )}
      </div>
    </Card>
  )
}
