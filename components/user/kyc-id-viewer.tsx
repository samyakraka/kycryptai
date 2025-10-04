"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Eye, EyeOff, Shield, Clock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

interface KYCViewData {
  lastViewedAt: Date | null;
  viewCount: number;
}

export function KYCIdViewer() {
  const { user, userData } = useAuth();
  const { toast } = useToast();
  const [kycId, setKycId] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [canView, setCanView] = useState(false);
  const [viewData, setViewData] = useState<KYCViewData>({
    lastViewedAt: null,
    viewCount: 0,
  });
  const [timeRemaining, setTimeRemaining] = useState<string>("");

  // Check if user can view KYC ID (once per year)
  const checkViewEligibility = (lastViewedAt: Date | null): boolean => {
    if (!lastViewedAt) return true;

    const now = new Date();
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(now.getFullYear() - 1);

    return lastViewedAt <= oneYearAgo;
  };

  // Calculate time remaining until next view
  const calculateTimeRemaining = (lastViewedAt: Date | null): string => {
    if (!lastViewedAt) return "";

    const now = new Date();
    const nextViewDate = new Date(lastViewedAt);
    nextViewDate.setFullYear(nextViewDate.getFullYear() + 1);

    if (now >= nextViewDate) return "";

    const timeDiff = nextViewDate.getTime() - now.getTime();
    const days = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    if (days > 30) {
      const months = Math.floor(days / 30);
      return `${months} month${months > 1 ? "s" : ""}`;
    }

    return `${days} day${days > 1 ? "s" : ""}`;
  };

  // Fetch user's KYC data and view history
  useEffect(() => {
    const fetchKYCData = async () => {
      if (!user) return;

      try {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setKycId(data.user_kyc_id || null);

          const lastViewed = data.kycLastViewedAt?.toDate() || null;
          const count = data.kycViewCount || 0;

          setViewData({
            lastViewedAt: lastViewed,
            viewCount: count,
          });

          setCanView(checkViewEligibility(lastViewed));
          setTimeRemaining(calculateTimeRemaining(lastViewed));
        }
      } catch (error) {
        console.error("Error fetching KYC data:", error);
        toast({
          title: "Error",
          description: "Failed to load KYC information.",
          variant: "destructive",
        });
      }
    };

    fetchKYCData();
  }, [user, toast]);

  // Handle revealing KYC ID
  const handleRevealKYC = async () => {
    if (!user || !canView || !kycId) return;

    setLoading(true);
    try {
      // Update Firestore with view timestamp
      await updateDoc(doc(db, "users", user.uid), {
        kycLastViewedAt: serverTimestamp(),
        kycViewCount: (viewData.viewCount || 0) + 1,
        updatedAt: serverTimestamp(),
      });

      setIsVisible(true);
      setCanView(false);

      const now = new Date();
      setViewData({
        lastViewedAt: now,
        viewCount: (viewData.viewCount || 0) + 1,
      });
      setTimeRemaining(calculateTimeRemaining(now));

      toast({
        title: "KYC ID Revealed",
        description:
          "Your KYC ID is now visible. Next view available in 1 year.",
      });

      // Auto-hide after 30 seconds for security
      setTimeout(() => {
        setIsVisible(false);
      }, 30000);
    } catch (error) {
      console.error("Error updating view record:", error);
      toast({
        title: "Error",
        description: "Failed to record view. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!kycId) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            KYC ID
          </CardTitle>
          <CardDescription>
            Your unique KYC identification number
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              No KYC ID found. Please contact support if you believe this is an
              error.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          KYC ID
        </CardTitle>
        <CardDescription>
          Your unique KYC identification number (viewable once per year)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* View Statistics */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>
              Viewed {viewData.viewCount} time
              {viewData.viewCount !== 1 ? "s" : ""}
            </span>
          </div>
          {viewData.lastViewedAt && (
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>
                Last viewed: {viewData.lastViewedAt.toLocaleDateString()}
              </span>
            </div>
          )}
        </div>

        {/* KYC ID Display */}
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
            <div className="flex-1">
              {isVisible ? (
                <div className="font-mono text-lg font-semibold tracking-wider">
                  {kycId}
                </div>
              ) : (
                <div className="font-mono text-lg text-muted-foreground">
                  ••••••••••••••••
                </div>
              )}
            </div>

            {canView ? (
              <Button
                onClick={handleRevealKYC}
                disabled={loading}
                size="sm"
                className="ml-4"
              >
                {loading ? (
                  "Loading..."
                ) : (
                  <>
                    <Eye className="h-4 w-4 mr-2" />
                    Reveal ID
                  </>
                )}
              </Button>
            ) : (
              <Badge variant="secondary" className="ml-4">
                <EyeOff className="h-4 w-4 mr-1" />
                Hidden
              </Badge>
            )}
          </div>

          {/* Time Remaining Alert */}
          {!canView && timeRemaining && (
            <Alert>
              <Clock className="h-4 w-4" />
              <AlertDescription>
                Next view available in approximately {timeRemaining}.
              </AlertDescription>
            </Alert>
          )}

          {/* First Time View Info */}
          {canView && viewData.viewCount === 0 && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                This is your first time viewing your KYC ID. After revealing it,
                you won't be able to view it again for one full year.
              </AlertDescription>
            </Alert>
          )}
        </div>

        {/* Security Notice */}
        <div className="text-xs text-muted-foreground bg-muted/30 p-3 rounded border">
          <p className="font-medium mb-1">🔒 Security Notice:</p>
          <ul className="space-y-1">
            <li>• KYC ID will automatically hide after 30 seconds</li>
            <li>• Can only be viewed once per year for security</li>
            <li>• Take a screenshot if you need to save it securely</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
