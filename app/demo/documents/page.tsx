"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Download, CheckCircle, Shield } from "lucide-react";

const documentTypes = [
  { id: "aadhaar", label: "Aadhaar Card", description: "Identity proof" },
  { id: "pan", label: "PAN Card", description: "Tax identification" },
  { id: "voter", label: "Voter ID", description: "Identity proof" },
];

// Mock data to demonstrate different states
const mockUserVerifications: Record<string, any> = {
  aadhaar: {
    verified: true,
    expiryDate: "04-10-2026",
    cloudUrl:
      "https://res.cloudinary.com/demo/image/upload/v1759559998/kycript_verified/aadhaar_52366152282_1759559995.pdf",
  },
  pan: {
    verified: true, // Also verified to show 66% state
    expiryDate: "04-10-2026",
    cloudUrl:
      "https://res.cloudinary.com/demo/image/upload/v1759559998/kycript_verified/pan_verification.pdf",
  },
  voter: {
    verified: false, // Not uploaded yet
  },
};

export default function DocumentsDemoPage() {
  // Calculate verification percentage
  const verifiedCount = documentTypes.filter(
    (doc) => mockUserVerifications[doc.id]?.verified === true
  ).length;
  const verificationPercentage = Math.round(
    (verifiedCount / documentTypes.length) * 100
  );

  const handleDownload = (cloudUrl: string, docLabel: string) => {
    if (cloudUrl) {
      window.open(cloudUrl, "_blank");
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">KYC Documents Demo</h1>
        <p className="text-muted-foreground mb-8">
          This demo shows how the UI behaves with different document
          verification states
        </p>

        <Card className="p-6 bg-card border-border/50">
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold mb-2">
                  Upload Documents
                </h2>
                <p className="text-muted-foreground">
                  Upload your documents for verification
                </p>
              </div>
              {verificationPercentage > 0 && (
                <Badge
                  className={`px-4 py-2 text-sm font-medium ${
                    verificationPercentage === 100
                      ? "bg-green-100 text-green-800 border-green-200"
                      : verificationPercentage >= 66
                      ? "bg-blue-100 text-blue-800 border-blue-200"
                      : "bg-yellow-100 text-yellow-800 border-yellow-200"
                  }`}
                >
                  <Shield className="h-4 w-4 mr-2" />
                  {verificationPercentage}% KYC Verified
                </Badge>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {documentTypes.map((doc) => {
              const verification = mockUserVerifications[doc.id];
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
                      ) : doc.id === "pan" ? (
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
                          className="block w-full text-sm"
                          disabled
                        />
                        <Button className="w-full" size="sm" disabled>
                          Verify
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">
              Demo States Shown:
            </h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>
                • <strong>Aadhaar Card:</strong> Verified ✅ - Shows download
                button and expiry date
              </li>
              <li>
                • <strong>PAN Card:</strong> Verified ✅ - Shows download button
                and expiry date
              </li>
              <li>
                • <strong>Voter ID:</strong> Not uploaded ⏳ - Shows upload
                interface
              </li>
            </ul>
            <p className="text-xs text-blue-700 mt-3">
              <strong>Verification Logic:</strong> With 2 out of 3 documents
              verified, this shows "66% KYC Verified". The percentage is
              calculated as: (Verified Documents / Total Documents) × 100
            </p>
            <ul className="text-xs text-blue-700 mt-2 space-y-1">
              <li>• 1/3 verified = 33% KYC Verified (Yellow badge)</li>
              <li>• 2/3 verified = 66% KYC Verified (Blue badge)</li>
              <li>• 3/3 verified = 100% KYC Verified (Green badge)</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
