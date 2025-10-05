"use client";

import type React from "react";
import { useState } from "react";
import {
  ChevronRight,
  BookOpen,
  Code,
  Shield,
  Zap,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
  {
    title: "Getting Started",
    icon: BookOpen,
    items: ["Introduction", "Quick Start", "Installation"],
  },
  {
    title: "API Reference",
    icon: Code,
    items: ["Authentication", "Endpoints", "Webhooks", "Rate Limits"],
  },
  {
    title: "Integration Guide",
    icon: Zap,
    items: ["Node.js", "Python", "React", "REST API"],
  },
  {
    title: "Security",
    icon: Shield,
    items: ["Data Privacy", "Compliance"],
  },
  {
    title: "FAQs",
    icon: HelpCircle,
    items: ["Common Issues", "Best Practices", "Troubleshooting"],
  },
];

export function DocsSidebar() {
  const [activeSection, setActiveSection] = useState("Introduction");

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: string
  ) => {
    e.preventDefault();
    const id = item.toLowerCase().replace(/\s+/g, "-");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(item);
    }
  };

  return (
    <aside className="w-64 border-r border-border bg-card/30 min-h-screen sticky top-16">
      <div className="p-6">
        <h2 className="text-lg font-bold mb-6">Documentation</h2>
        <nav className="space-y-6">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div key={index}>
                <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-2">
                  <Icon className="h-4 w-4" />
                  {section.title}
                </div>
                <ul className="space-y-1 ml-6">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <a
                        href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 rounded text-sm transition-colors cursor-pointer",
                          activeSection === item
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                        )}
                        onClick={(e) => handleClick(e, item)}
                      >
                        <ChevronRight className="h-3 w-3" />
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
