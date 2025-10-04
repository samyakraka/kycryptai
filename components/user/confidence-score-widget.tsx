"use client";

import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";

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
        } else {
          setTargetScore(0);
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

      <p className="text-center text-sm text-muted-foreground mt-4">
        Based on verified documents
      </p>
    </Card>
  );
}
