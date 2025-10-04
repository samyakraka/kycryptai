"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";

const documentTypes = [
  { id: "aadhaar", label: "Aadhaar Card" },
  { id: "pan", label: "PAN Card" },
  { id: "voter", label: "Voter ID" },
];

const statusConfig = {
  verified: {
    icon: CheckCircle,
    color: "text-success",
    bg: "bg-success/10",
    label: "Verified",
  },
  processing: {
    icon: Loader2,
    color: "text-warning",
    bg: "bg-warning/10",
    label: "Processing",
  },
  pending: {
    icon: Clock,
    color: "text-muted-foreground",
    bg: "bg-secondary",
    label: "Pending",
  },
  failed: {
    icon: XCircle,
    color: "text-destructive",
    bg: "bg-destructive/10",
    label: "Failed",
  },
};

export function VerificationTracker() {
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

  const getVerificationStatus = (docId: string): keyof typeof statusConfig => {
    const verification = userVerifications[docId];
    if (verification?.verified === true) {
      return "verified";
    }
    // You can add more logic here for processing/pending states
    return "pending";
  };

  const getVerificationDate = (docId: string) => {
    const verification = userVerifications[docId];
    if (verification?.updatedAt) {
      return new Date(
        verification.updatedAt.seconds * 1000
      ).toLocaleDateString();
    }
    return "Not uploaded";
  };

  return (
    <Card className="p-6 bg-card border-border/50">
      <h2 className="text-xl font-semibold mb-4">Verification Status</h2>

      <div className="space-y-3">
        {documentTypes.map((docType) => {
          const status = getVerificationStatus(docType.id);
          const config = statusConfig[status as keyof typeof statusConfig];
          const Icon = config.icon;
          const date = getVerificationDate(docType.id);

          return (
            <div
              key={docType.id}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full ${config.bg} flex items-center justify-center`}
                >
                  <Icon className={`h-4 w-4 ${config.color}`} />
                </div>
                <div>
                  <p className="font-medium text-sm">{docType.label}</p>
                  <p className="text-xs text-muted-foreground">{date}</p>
                </div>
              </div>
              <Badge variant="secondary" className={config.bg}>
                {config.label}
              </Badge>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
