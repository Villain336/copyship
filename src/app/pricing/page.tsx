import Link from "next/link";
import { Check, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PLANS = [
  {
    name: "Free",
    price: 0,
    description: "Try CopyShip with basic features",
    features: [
      "1 project",
      "Terms of Service + Privacy Policy",
      "Hosted pages (CopyShip branding)",
      "Export as HTML/Markdown",
    ],
    cta: "Get Started Free",
    variant: "outline" as const,
  },
  {
    name: "Starter",
    price: 19,
    yearlyPrice: 190,
    description: "Perfect for a single SaaS product",
    features: [
      "1 project",
      "All 6 document types",
      "Hosted pages (CopyShip branding)",
      "Export as HTML/Markdown",
      "Email support",
    ],
    cta: "Start with Starter",
    variant: "outline" as const,
  },
  {
    name: "Pro",
    price: 39,
    yearlyPrice: 390,
    description: "For growing businesses with multiple products",
    popular: true,
    features: [
      "Up to 5 projects",
      "All document types",
      "Custom branding (no CopyShip badge)",
      "Priority regeneration",
      "Export in all formats",
      "Chat support",
    ],
    cta: "Start with Pro",
    variant: "default" as const,
  },
  {
    name: "Business",
    price: 79,
    yearlyPrice: 790,
    description: "For agencies and teams",
    features: [
      "Unlimited projects",
      "All Pro features",
      "White-label hosted pages",
      "API access",
      "Team members (up to 5)",
      "Custom domain support",
      "Dedicated support",
    ],
    cta: "Start with Business",
    variant: "outline" as const,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center space-x-2">
            <FileText className="h-6 w-6" />
            <span className="text-xl font-bold">CopyShip</span>
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Simple, Transparent Pricing</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Start free, upgrade when you need more. All plans include AI-generated legal documents.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={plan.popular ? "relative border-primary shadow-lg" : ""}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                  Most Popular
                </Badge>
              )}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">
                    ${plan.price}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-muted-foreground">/month</span>
                  )}
                </div>
                {plan.yearlyPrice && (
                  <p className="text-sm text-muted-foreground">
                    or ${plan.yearlyPrice}/year
                  </p>
                )}
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/signup" className="w-full">
                  <Button className="w-full" variant={plan.variant}>
                    {plan.cta}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-2xl text-center">
          <h2 className="text-2xl font-bold">14-Day Money-Back Guarantee</h2>
          <p className="mt-4 text-muted-foreground">
            Try any paid plan risk-free. If you&apos;re not satisfied within 14 days,
            we&apos;ll refund your payment — no questions asked.
          </p>
        </div>
      </main>
    </div>
  );
}
