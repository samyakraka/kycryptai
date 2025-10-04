"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  FileText,
  Calendar,
  AlertTriangle,
  Shield,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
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

export function DetailedVerificationHistory() {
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
  const allDocuments = documentTypes.map((docType) => {
    const verification = userVerifications[docType.id];

    // Show all documents, not just verified ones
    if (!verification) {
      return {
        id: docType.id,
        document: docType.label,
        date: "Not uploaded",
        uploadDate: null,
        status: "not-uploaded",
        score: 0,
        validity: "Not applicable",
        isValid: false,
        isExpiringSoon: false,
        cloudUrl: null,
        verificationDetails: "Document not uploaded yet",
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

    const uploadDate = verification.updatedAt
      ? new Date(verification.updatedAt.seconds * 1000)
      : null;

    return {
      id: docType.id,
      document: docType.label,
      date: uploadDate ? uploadDate.toLocaleDateString() : "Unknown",
      uploadDate: uploadDate,
      status: isVerified
        ? "verified"
        : verification.verified === false
        ? "rejected"
        : "pending",
      score: isVerified ? 100 : 0,
      validity: validityStatus,
      isValid: isValid,
      isExpiringSoon: isExpiringSoon,
      cloudUrl: verification.cloudUrl,
      verificationDetails: isVerified
        ? "AI verification completed successfully"
        : verification.verified === false
        ? "Document verification failed - please reupload"
        : "Awaiting verification",
    };
  });

  const handleDownload = (cloudUrl?: string | null) => {
    if (cloudUrl) {
      window.open(cloudUrl, "_blank");
    }
  };

  const getStatusConfig = (
    status: string,
    isValid: boolean,
    isExpiringSoon: boolean
  ) => {
    if (status === "verified") {
      if (!isValid) {
        return {
          icon: XCircle,
          color: "text-red-500",
          bg: "bg-red-500/10",
          border: "border-red-500/20",
          badge: "bg-red-500/10 text-red-500 border-red-500/20",
          badgeText: "Expired",
        };
      } else if (isExpiringSoon) {
        return {
          icon: AlertTriangle,
          color: "text-orange-500",
          bg: "bg-orange-500/10",
          border: "border-orange-500/20",
          badge: "bg-orange-500/10 text-orange-500 border-orange-500/20",
          badgeText: "Expiring Soon",
        };
      } else {
        return {
          icon: CheckCircle2,
          color: "text-green-500",
          bg: "bg-green-500/10",
          border: "border-green-500/20",
          badge: "bg-green-500/10 text-green-500 border-green-500/20",
          badgeText: "Valid",
        };
      }
    } else if (status === "pending") {
      return {
        icon: Clock,
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/20",
        badge: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
        badgeText: "Pending",
      };
    } else if (status === "rejected") {
      return {
        icon: XCircle,
        color: "text-red-500",
        bg: "bg-red-500/10",
        border: "border-red-500/20",
        badge: "bg-red-500/10 text-red-500 border-red-500/20",
        badgeText: "Rejected",
      };
    } else {
      return {
        icon: FileText,
        color: "text-gray-500",
        bg: "bg-gray-500/10",
        border: "border-gray-500/20",
        badge: "bg-gray-500/10 text-gray-500 border-gray-500/20",
        badgeText: "Not Uploaded",
      };
    }
  };

  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">
            Document Verification Status
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Current status of all your uploaded documents
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {allDocuments.map((item) => {
          const config = getStatusConfig(
            item.status,
            item.isValid,
            item.isExpiringSoon
          );
          const Icon = config.icon;

          return (
            <div
              key={item.id}
              className={`p-6 rounded-lg transition-colors border ${config.border} ${config.bg}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`p-3 rounded-lg ${config.bg}`}>
                    <Icon className={`h-6 w-6 ${config.color}`} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{item.document}</h3>
                      <Badge className={config.badge}>{config.badgeText}</Badge>
                    </div>

                    <p className="text-muted-foreground mb-3">
                      {item.verificationDetails}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Upload Date</p>
                        <p className="font-medium">{item.date}</p>
                      </div>

                      {item.status !== "not-uploaded" && (
                        <>
                          <div>
                            <p className="text-muted-foreground">
                              Confidence Score
                            </p>
                            <p
                              className={`font-medium ${
                                item.score === 100
                                  ? "text-green-500"
                                  : "text-red-500"
                              }`}
                            >
                              {item.score}%
                            </p>
                          </div>

                          <div>
                            <p className="text-muted-foreground">
                              Validity Status
                            </p>
                            <div className="flex items-center gap-1">
                              {!item.isValid && item.status === "verified" ? (
                                <AlertTriangle className="h-3 w-3 text-red-500" />
                              ) : item.isExpiringSoon ? (
                                <AlertTriangle className="h-3 w-3 text-orange-500" />
                              ) : item.status === "verified" ? (
                                <Calendar className="h-3 w-3 text-green-500" />
                              ) : (
                                <Calendar className="h-3 w-3 text-muted-foreground" />
                              )}
                              <p
                                className={`font-medium ${
                                  !item.isValid && item.status === "verified"
                                    ? "text-red-500"
                                    : item.isExpiringSoon
                                    ? "text-orange-500"
                                    : item.status === "verified"
                                    ? "text-green-500"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {item.validity}
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {item.cloudUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownload(item.cloudUrl)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  )}

                  {item.uploadDate && (
                    <div className="text-xs text-muted-foreground">
                      <Shield className="h-3 w-3 inline mr-1" />
                      Blockchain Secured
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {allDocuments.every((item) => item.status === "not-uploaded") && (
        <div className="text-center py-12 text-muted-foreground">
          <FileText className="h-16 w-16 mx-auto mb-4 opacity-30" />
          <h3 className="text-lg font-medium mb-2">No Documents Uploaded</h3>
          <p>Upload your documents to start the verification process</p>
        </div>
      )}
    </Card>
  );
}
