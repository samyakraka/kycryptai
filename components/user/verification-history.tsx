"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Calendar, AlertTriangle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";

const documentTypes = [
  {
    id: "aadhaar",
    label: "Aadhaar Card",
    defaultValidity: "6 months",
    validityMonths: 6,
  },
  {
    id: "pan",
    label: "PAN Card",
    defaultValidity: "1 year",
    validityMonths: 12,
  },
  {
    id: "voter",
    label: "Voter ID",
    defaultValidity: "6 months",
    validityMonths: 6,
  },
];

export function VerificationHistory() {
  const { user } = useAuth() as any;
  const [userVerifications, setUserVerifications] = useState<
    Record<string, any>
  >({});

  // Listen to user verification data from Firebase
  useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(doc(db, "users", user.uid), (doc) => {
      if (doc.exists()) {
        const userData = doc.data();
        if (userData.verifications) {
          setUserVerifications(userData.verifications);
        }
      }
    });

    return () => unsubscribe();
  }, [user]);

  // Helper function to check if document is still valid
  const isDocumentValid = (verification: any, docType: any) => {
    if (!verification?.expiryDate) {
      // If no expiry date is available, use default validity period
      const uploadDate = verification.updatedAt
        ? new Date(verification.updatedAt.seconds * 1000)
        : new Date();

      const expiryDate = new Date(uploadDate);
      expiryDate.setMonth(expiryDate.getMonth() + docType.validityMonths);

      return new Date() <= expiryDate;
    }

    // If expiry date is available, check against it
    const expiryDate = new Date(verification.expiryDate);
    return new Date() <= expiryDate;
  };

  // Helper function to get validity status text
  const getValidityStatus = (verification: any, docType: any) => {
    if (!verification?.expiryDate) {
      // Calculate expiry based on upload date and default validity
      const uploadDate = verification.updatedAt
        ? new Date(verification.updatedAt.seconds * 1000)
        : new Date();

      const expiryDate = new Date(uploadDate);
      expiryDate.setMonth(expiryDate.getMonth() + docType.validityMonths);

      const isValid = new Date() <= expiryDate;
      const today = new Date();
      const timeDiff = expiryDate.getTime() - today.getTime();
      const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

      if (!isValid) {
        return "Expired";
      } else if (daysDiff <= 30) {
        return `Expires in ${daysDiff} days`;
      } else {
        return `Valid until ${expiryDate.toLocaleDateString()}`;
      }
    }

    // Use the actual expiry date from the document
    const expiryDate = new Date(verification.expiryDate);
    const isValid = new Date() <= expiryDate;
    const today = new Date();
    const timeDiff = expiryDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    if (!isValid) {
      return "Expired";
    } else if (daysDiff <= 30) {
      return `Expires in ${daysDiff} days`;
    } else {
      return `Valid until ${expiryDate.toLocaleDateString()}`;
    }
  };

  // Transform Firebase data into history format
  const history = documentTypes.map((docType) => {
    const verification = userVerifications[docType.id];

    // Show all documents, not just verified ones
    if (!verification) {
      return {
        id: docType.id,
        document: docType.label,
        date: "Not uploaded",
        status: "not-uploaded",
        score: 0,
        validity: "Not applicable",
        isValid: false,
        isExpiringSoon: false,
        cloudUrl: null,
      };
    }

    const isVerified = verification.verified === true;
    const isValid = isVerified ? isDocumentValid(verification, docType) : false;
    const validityStatus = isVerified
      ? getValidityStatus(verification, docType)
      : "Not verified";

    // Check if document is expiring soon (within 30 days)
    const isExpiringSoon =
      isVerified && isValid && validityStatus.includes("Expires in");

    return {
      id: docType.id,
      document: docType.label,
      date: verification.updatedAt
        ? new Date(verification.updatedAt.seconds * 1000).toLocaleDateString()
        : "Unknown",
      status: isVerified ? "verified" : "not-verified",
      score: isVerified ? 100 : 0, // 100% if verified, 0% if not verified
      validity: validityStatus,
      isValid: isValid,
      isExpiringSoon: isExpiringSoon,
      cloudUrl: verification.cloudUrl,
    };
  }) as Array<{
    id: string;
    document: string;
    date: string;
    status: string;
    score: number;
    validity: string;
    isValid: boolean;
    isExpiringSoon?: boolean;
    cloudUrl?: string | null;
  }>;

  // Separate verified documents for the main display
  const verifiedHistory = history.filter((item) => item.status === "verified");

  const handleDownload = (cloudUrl?: string | null) => {
    if (cloudUrl) {
      window.open(cloudUrl, "_blank");
    }
  };

  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Verification History</h2>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </div>

      <div className="space-y-3">
        {verifiedHistory.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No verified documents yet</p>
            <p className="text-sm">
              Upload and verify your documents to see history
            </p>
          </div>
        ) : (
          verifiedHistory.map((item) => (
            <div
              key={item.id}
              className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
                !item.isValid
                  ? "bg-destructive/5 hover:bg-destructive/10 border border-destructive/20"
                  : item.isExpiringSoon
                  ? "bg-yellow-500/5 hover:bg-yellow-500/10 border border-yellow-500/20"
                  : "bg-secondary/30 hover:bg-secondary/50"
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    !item.isValid
                      ? "bg-destructive/10"
                      : item.isExpiringSoon
                      ? "bg-yellow-500/10"
                      : "bg-primary/10"
                  }`}
                >
                  <FileText
                    className={`h-5 w-5 ${
                      !item.isValid
                        ? "text-destructive"
                        : item.isExpiringSoon
                        ? "text-yellow-600"
                        : "text-primary"
                    }`}
                  />
                </div>
                <div>
                  <p className="font-medium">{item.document}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-sm text-muted-foreground">{item.date}</p>
                    <span className="text-muted-foreground">•</span>
                    <p
                      className={`text-sm font-medium ${
                        item.score === 100 ? "text-success" : "text-destructive"
                      }`}
                    >
                      Score: {item.score}%
                    </p>
                    <span className="text-muted-foreground">•</span>
                    <div
                      className={`flex items-center gap-1 text-sm ${
                        !item.isValid
                          ? "text-destructive font-medium"
                          : item.isExpiringSoon
                          ? "text-yellow-600 font-medium"
                          : "text-muted-foreground"
                      }`}
                    >
                      {!item.isValid ? (
                        <AlertTriangle className="h-3 w-3" />
                      ) : item.isExpiringSoon ? (
                        <AlertTriangle className="h-3 w-3" />
                      ) : (
                        <Calendar className="h-3 w-3" />
                      )}
                      <span>{item.validity}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className={`${
                    !item.isValid
                      ? "bg-destructive/10 text-destructive border-destructive/20"
                      : item.isExpiringSoon
                      ? "bg-yellow-500/10 text-yellow-600 border-yellow-500/20"
                      : "bg-success/10 text-success border-success/20"
                  }`}
                >
                  {!item.isValid
                    ? "Expired"
                    : item.isExpiringSoon
                    ? "Expiring Soon"
                    : "Valid"}
                </Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDownload(item.cloudUrl)}
                  disabled={!item.cloudUrl}
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
