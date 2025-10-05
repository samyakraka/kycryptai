"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
            Reinventing KYC with{" "}
            <span className="text-primary">AI-ML, API-First & Consent-Based</span>{" "}
            Verification
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Build a secure, reusable KYC platform that acts as a{" "}
            <strong>"KYC Registry"</strong> for private institutions. Users
            verify once via{" "}
            <strong>
              official government APIs (Aadhaar, PAN, DigiLocker, etc.)
            </strong>
            , and receive a unique <strong>KYC ID</strong> - reusable across
            platforms.
          </p>

          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Institutions can instantly verify users through{" "}
            <strong>API or portal access</strong>, without storing or collecting
            documents again.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-lg px-8 h-12"
              >
                Start Verification
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 h-12 bg-transparent"
              >
                View Pricing
              </Button>
            </Link>
            <Link href="/demo">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 h-12 bg-transparent"
              >
                Watch Demo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
