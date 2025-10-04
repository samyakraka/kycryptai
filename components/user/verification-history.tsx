"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";

const documentTypes = [
  { id: "aadhaar", label: "Aadhaar Card", defaultValidity: "6 months" },
  { id: "pan", label: "PAN Card", defaultValidity: "1 year" },
  { id: "voter", label: "Voter ID", defaultValidity: "6 months" },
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

  // Transform Firebase data into history format
  const history = documentTypes
    .map((docType) => {
      const verification = userVerifications[docType.id];
      if (!verification?.verified) return null;

      return {
        id: docType.id,
        document: docType.label,
        date: verification.updatedAt
          ? new Date(verification.updatedAt.seconds * 1000).toLocaleDateString()
          : "Unknown",
        status: "verified",
        score: 98.5, // Default score - you can store this in Firebase if needed
        validity: docType.defaultValidity,
        cloudUrl: verification.cloudUrl,
      };
    })
    .filter(Boolean) as Array<{
    id: string;
    document: string;
    date: string;
    status: string;
    score: number;
    validity: string;
    cloudUrl?: string;
  }>;

  const handleDownload = (cloudUrl?: string) => {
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
        {history.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No verified documents yet</p>
            <p className="text-sm">
              Upload and verify your documents to see history
            </p>
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{item.document}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-sm text-muted-foreground">{item.date}</p>
                    <span className="text-muted-foreground">•</span>
                    <p className="text-sm text-success">Score: {item.score}%</p>
                    <span className="text-muted-foreground">•</span>
                    <p className="text-sm text-muted-foreground">
                      Valid: {item.validity}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className="bg-success/10 text-success"
                >
                  Verified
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
