"use client";

import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import { Copy } from "lucide-react";

const documentTypes = [
  { id: "aadhaar", label: "Aadhaar Card" },
  { id: "pan", label: "PAN Card" },
  { id: "voter", label: "Voter ID" },
];

export function ConfidenceScoreWidget() {
  const { user } = useAuth() as any;
  const [score, setScore] = useState(0);
  const [targetScore, setTargetScore] = useState(0);
  const [userVerifications, setUserVerifications] = useState<
    Record<string, any>
  >({});
  const [userKycId, setUserKycId] = useState<string | null>(null);

  // Listen to user verification data from Firebase
  useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(doc(db, "users", user.uid), (doc) => {
      if (doc.exists()) {
        const userData = doc.data();
        if (userData.verifications) {
          setUserVerifications(userData.verifications);
          // Calculate percentage based on verified documents
          const verifiedCount = documentTypes.filter(
            (docType) => userData.verifications[docType.id]?.verified === true
          ).length;
          const percentage = Math.round(
            (verifiedCount / documentTypes.length) * 100
          );
          setTargetScore(percentage);

          // Check if all documents are verified and get user_kyc_id
          if (verifiedCount === documentTypes.length) {
            // Find the first verified document that has a userKycId
            const docWithKycId = documentTypes.find(
              (docType) => 
                userData.verifications[docType.id]?.verified === true && 
                userData.verifications[docType.id]?.userKycId
            );
            if (docWithKycId) {
              const kycId = userData.verifications[docWithKycId.id]?.userKycId;
              console.log("Found verified doc with KYC ID:", docWithKycId.id, "KYC ID:", kycId);
              setUserKycId(kycId);
            } else {
              console.log("All documents verified but no userKycId found");
              setUserKycId(null);
            }
          } else {
            console.log("Not all documents verified. Count:", verifiedCount, "Total:", documentTypes.length);
            setUserKycId(null);
          }
        } else {
          setTargetScore(0);
          setUserKycId(null);
        }
      }
    });

    return () => unsubscribe();
  }, [user]);

  // Animate score to target
  useEffect(() => {
    const timer = setTimeout(() => {
      if (score < targetScore) {
        setScore((prev) => Math.min(prev + 1, targetScore));
      } else if (score > targetScore) {
        setScore((prev) => Math.max(prev - 1, targetScore));
      }
    }, 20);
    return () => clearTimeout(timer);
  }, [score, targetScore]);

  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card className="p-6 bg-card border-border/50">
      <h2 className="text-xl font-semibold mb-6">Overall Confidence Score</h2>

      <div className="flex items-center justify-center">
        <div className="relative w-48 h-48">
          <svg className="transform -rotate-90 w-48 h-48">
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-secondary"
            />
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="text-primary transition-all duration-300"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="text-4xl font-bold">{score}%</span>
            <span className="text-sm text-muted-foreground">Authenticity</span>
          </div>
        </div>
      </div>

      <div className="text-center mt-4">
        <p className="text-sm text-muted-foreground mb-2">
          Based on verified documents
        </p>
        
        {userKycId && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-3">
            <p className="text-xs text-green-700 font-medium mb-1">Your KYC ID</p>

            <div className="flex items-center justify-between bg-green-100 px-2 py-1 rounded">
              <p className="text-sm font-mono text-green-800 break-all">{userKycId}</p>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(userKycId);
                }}
                className="ml-2 p-1 rounded hover:bg-green-200 transition"
                title="Copy KYC ID"
              >
                <Copy className="w-4 h-4 text-green-700 hover:text-green-900" />
              </button>
            </div>
          </div>
        )}
        
        
      </div>
    </Card>
  );
}
