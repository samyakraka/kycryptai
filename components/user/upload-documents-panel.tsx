"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Download, CheckCircle, Shield } from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { db } from "@/lib/firebase";
import { doc, setDoc, getDoc, serverTimestamp, onSnapshot } from "firebase/firestore";

const documentTypes = [
  { id: "aadhaar", label: "Aadhaar Card", description: "Identity proof" },
  { id: "pan", label: "PAN Card", description: "Tax identification" },
  { id: "voter", label: "Voter ID", description: "Identity proof" },
];

export function UploadDocumentsPanel() {
  const { user } = useAuth() as any;
  const [uploading, setUploading] = useState<string | null>(null);
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [verifying, setVerifying] = useState<Record<string, boolean>>({});
  const [verified, setVerified] = useState<Record<string, boolean>>({});
  const [userVerifications, setUserVerifications] = useState<
    Record<string, any>
  >({});

  const canVerify = useMemo(
    () => (id: string) => Boolean(files[id]) && !verifying[id],
    [files, verifying]
  );

  // Listen to user verification data from Firebase
  useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(doc(db, "users", user.uid), (doc) => {
      if (doc.exists()) {
        const userData = doc.data();
        if (userData.verifications) {
          setUserVerifications(userData.verifications);
          // Update local verified state based on Firebase data
          const verifiedFromDB: Record<string, boolean> = {};
          Object.keys(userData.verifications).forEach((key) => {
            verifiedFromDB[key] = userData.verifications[key].verified || false;
          });
          setVerified(verifiedFromDB);
        }
      }
    });

    return () => unsubscribe();
  }, [user]);

  // Calculate KYC completion status and percentage
  const verificationStats = useMemo(() => {
    const verifiedCount = documentTypes.filter(
      (doc) => userVerifications[doc.id]?.verified === true
    ).length;
    const totalCount = documentTypes.length;
    const percentage = Math.round((verifiedCount / totalCount) * 100);
    const allVerified = verifiedCount === totalCount;

    return {
      verifiedCount,
      totalCount,
      percentage,
      allVerified,
    };
  }, [userVerifications]);

  const handleFileChange = (id: string, file: File | null) => {
    setFiles((prev) => ({ ...prev, [id]: file }));
    setResponses((prev) => ({ ...prev, [id]: null }));
  };

  const verifyDoc = async (id: string) => {
    const file = files[id];
    if (!file) return;
    setVerifying((p) => ({ ...p, [id]: true }));
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("doc_type", id);

      const res = await fetch("http://127.0.0.1:8000/api/verify", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      console.log("Backend response for", id, ":", data);
      setResponses((p) => ({ ...p, [id]: data }));

      if (data?.verified && user) {
        // Mark as verified in user's document
        const ref = doc(db, "users", user.uid);
        
        // Get existing verifications to preserve other document data
        const userDoc = await getDoc(ref);
        const existingVerifications = userDoc.exists() ? userDoc.data().verifications || {} : {};
        
        await setDoc(
          ref,
          {
            verifications: {
              ...existingVerifications,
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
        );
        setVerified((p) => ({ ...p, [id]: true }));
      }
    } catch (e) {
      console.error(e);
      alert("Verification failed");
    } finally {
      setVerifying((p) => ({ ...p, [id]: false }));
    }
  };

  const handleDownload = (cloudUrl: string, docLabel: string) => {
    if (cloudUrl) {
      window.open(cloudUrl, "_blank");
    }
  };

  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Upload Documents</h2>
            <p className="text-muted-foreground">
              Upload your documents for verification
            </p>
          </div>
          {verificationStats.percentage > 0 && (
            <Badge
              className={`px-4 py-2 text-sm font-medium ${
                verificationStats.percentage === 100
                  ? "bg-green-100 text-green-800 border-green-200"
                  : verificationStats.percentage >= 66
                  ? "bg-blue-100 text-blue-800 border-blue-200"
                  : "bg-yellow-100 text-yellow-800 border-yellow-200"
              }`}
            >
              <Shield className="h-4 w-4 mr-2" />
              {verificationStats.percentage}% KYC Verified
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {documentTypes.map((doc) => {
          const verification = userVerifications[doc.id];
          const isVerified = verification?.verified === true;

          return (
            <div
              key={doc.id}
              className={`border-2 rounded-lg p-6 transition-all duration-300 ${
                isVerified
                  ? "border-green-200 bg-green-50/50 hover:border-green-300"
                  : "border-dashed border-border hover:border-primary"
              }`}
            >
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-lg flex items-center justify-center">
                  {isVerified ? (
                    <div className="bg-green-100 rounded-lg w-12 h-12 flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                  ) : verifying[doc.id] ? (
                    <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-2 border-primary border-t-transparent" />
                    </div>
                  ) : (
                    <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center">
                      <Upload className="h-6 w-6 text-primary" />
                    </div>
                  )}
                </div>
                <h3 className="font-semibold mb-1">{doc.label}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {doc.description}
                </p>

                {isVerified ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center text-sm text-green-600 font-medium">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Verified
                    </div>
                    {verification.expiryDate && (
                      <p className="text-xs text-muted-foreground">
                        Expires: {verification.expiryDate}
                      </p>
                    )}
                    {verification.cloudUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleDownload(verification.cloudUrl, doc.label)
                        }
                        className="w-full"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="file"
                      onChange={(e) =>
                        handleFileChange(doc.id, e.target.files?.[0] || null)
                      }
                      className="block w-full text-sm"
                    />
                    <Button
                      onClick={() => verifyDoc(doc.id)}
                      disabled={!canVerify(doc.id)}
                      className="w-full"
                      size="sm"
                    >
                      {verifying[doc.id] ? "Verifying..." : "Verify"}
                    </Button>
                  </div>
                )}
              </div>

              {!isVerified && responses[doc.id] && (
                <div className="mt-4 bg-secondary/30 p-3 rounded text-sm">
                  <div className="font-medium mb-1">Response</div>
                  <div className="space-y-1">
                    <div>
                      <span className="text-muted-foreground">Verified:</span>{" "}
                      {String(responses[doc.id].verified)}
                    </div>
                    {responses[doc.id].user_kyc_id && (
                      <div>
                        <span className="text-muted-foreground">
                          User KYC ID:
                        </span>{" "}
                        {responses[doc.id].user_kyc_id}
                      </div>
                    )}
                    {responses[doc.id].expiry_date && (
                      <div>
                        <span className="text-muted-foreground">Expiry:</span>{" "}
                        {responses[doc.id].expiry_date}
                      </div>
                    )}
                    {responses[doc.id].cloud_url && (
                      <div className="truncate">
                        <span className="text-muted-foreground">
                          Cloud URL:
                        </span>{" "}
                        <a
                          className="underline"
                          href={responses[doc.id].cloud_url}
                          target="_blank"
                        >
                          {responses[doc.id].cloud_url}
                        </a>
                      </div>
                    )}
                  </div>
                  {Array.isArray(responses[doc.id].logs) && (
                    <ul className="mt-2 list-disc list-inside text-xs text-muted-foreground">
                      {responses[doc.id].logs.map((l: any, i: number) => (
                        <li key={i}>{String(l)}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
