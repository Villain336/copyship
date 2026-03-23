import Link from "next/link";
import {
  FileText,
  Shield,
  Cookie,
  Scale,
  AlertTriangle,
  RotateCcw,
  Check,
  ArrowRight,
  Zap,
  Globe,
  Download,
} from "lucide-react";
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const DOCUMENT_TYPES = [
  {
    icon: FileText,
    title: "Terms of Service",
    description:
      "Define the rules and guidelines for using your product or service.",
  },
  {
    icon: Shield,
    title: "Privacy Policy",
    description:
      "Explain how you collect, use, and protect user data. GDPR & CCPA ready.",
  },
  {
    icon: Cookie,
    title: "Cookie Policy",
    description:
      "Disclose your use of cookies and tracking technologies to visitors.",
  },
  {
    icon: Scale,
    title: "Acceptable Use Policy",
    description:
      "Set boundaries on how users can interact with your platform.",
  },
  {
    icon: AlertTriangle,
    title: "DMCA Policy",
    description:
      "Protect your platform with a proper copyright infringement notice process.",
  },
  {
    icon: RotateCcw,
    title: "Refund Policy",
    description:
      "Clearly communicate your refund terms and conditions to customers.",
  },
];

const PRICING_PLANS = [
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
  },
];

const FAQ_ITEMS = [
  {
    question: "Is this legal advice?",
    answer:
      "No. CopyShip generates legally-informed documents based on best practices and common legal frameworks, but the output does not constitute legal advice. We always recommend having an attorney review your documents for your specific situation.",
  },
  {
    question: "How often do documents update?",
    answer:
      "You can regenerate your documents at any time. Pro and Business plans include priority regeneration when regulations change. We monitor major legal frameworks like GDPR, CCPA/CPRA, and others for updates.",
  },
  {
    question: "Can I customize the generated documents?",
    answer:
      "Yes! After generation, you can edit any section inline. You can also regenerate individual sections while keeping your edits in other areas.",
  },
  {
    question: "What jurisdictions are supported?",
    answer:
      "CopyShip generates documents compliant with US federal law, EU GDPR, UK data protection, CCPA/CPRA (California), PIPEDA (Canada), Australian Privacy Act, and Brazilian LGPD. Our questionnaire adapts the output based on where your users are located.",
  },
  {
    question: "Can I host the pages on my own domain?",
    answer:
      "Business plan users can connect a custom domain. All plans include hosted pages at copyship.io/p/your-slug that you can link to from your website.",
  },
  {
    question: "What if I need to cancel?",
    answer:
      "You can cancel anytime. We offer a 14-day money-back guarantee. Your documents remain accessible even after cancellation, though you won't be able to regenerate or create new ones.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center space-x-2">
            <FileText className="h-6 w-6" />
            <span className="text-xl font-bold">CopyShip</span>
          </Link>
          <nav className="hidden items-center space-x-6 md:flex">
            <Link
              href="#features"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Features
            </Link>
            <Link
              href="#pricing"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Pricing
            </Link>
            <Link
              href="#faq"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              FAQ
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Log in
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 text-center md:py-32">
          <Badge variant="secondary" className="mb-4">
            Trusted by 500+ SaaS companies
          </Badge>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Every App Needs Legal Pages.{" "}
            <span className="text-primary">Generate Yours in 60 Seconds.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Terms of Service, Privacy Policy, Cookie Policy, and more — generated
            from a simple questionnaire. Legally-informed, jurisdiction-aware, and
            ready to publish.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                Generate Your Policies <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#pricing">
              <Button variant="outline" size="lg">
                View Pricing
              </Button>
            </Link>
          </div>
        </section>

        {/* Problem Section */}
        <section className="border-y bg-muted/50 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold">The Problem</h2>
            <div className="mx-auto mt-10 grid max-w-4xl gap-8 md:grid-cols-3">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-destructive">$2,000+</div>
                <p className="text-muted-foreground">
                  Average cost to have a lawyer draft your legal pages
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-destructive">Illegal</div>
                <p className="text-muted-foreground">
                  Copying policies from another website violates copyright law
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-destructive">Risky</div>
                <p className="text-muted-foreground">
                  Operating without proper policies exposes you to lawsuits and fines
                </p>
              </div>
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground">
              CopyShip generates legally-informed policy pages tailored to your
              business for just <strong className="text-foreground">$19/month</strong>.
            </p>
          </div>
        </section>

        {/* How It Works */}
        <section className="container mx-auto px-4 py-20">
          <h2 className="text-center text-3xl font-bold">How It Works</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
            Three simple steps to get your legal pages live
          </p>
          <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">1. Answer Questions</h3>
              <p className="mt-2 text-muted-foreground">
                Fill out a simple questionnaire about your business, data practices,
                and preferences.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <FileText className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">2. AI Generates</h3>
              <p className="mt-2 text-muted-foreground">
                Our AI creates customized, jurisdiction-aware legal documents
                tailored to your answers.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Globe className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">3. Publish or Embed</h3>
              <p className="mt-2 text-muted-foreground">
                Host on CopyShip, download as HTML/Markdown, or embed directly on
                your site.
              </p>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="border-y bg-muted/50 py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-3xl font-bold">
              All the Legal Pages You Need
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
              Generate six essential legal documents, customized for your business
            </p>
            <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {DOCUMENT_TYPES.map((doc) => (
                <Card key={doc.title}>
                  <CardHeader>
                    <doc.icon className="h-10 w-10 text-primary" />
                    <CardTitle className="mt-2">{doc.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {doc.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Features */}
        <section className="container mx-auto px-4 py-20">
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Globe,
                title: "Jurisdiction-Aware",
                description: "GDPR, CCPA, PIPEDA, LGPD and more",
              },
              {
                icon: Zap,
                title: "Instant Generation",
                description: "Documents ready in under 60 seconds",
              },
              {
                icon: Download,
                title: "Multiple Formats",
                description: "HTML, Markdown, PDF, or hosted pages",
              },
              {
                icon: Shield,
                title: "Always Up to Date",
                description: "Regenerate when regulations change",
              },
            ].map((feature) => (
              <div key={feature.title} className="text-center">
                <feature.icon className="mx-auto h-8 w-8 text-primary" />
                <h3 className="mt-3 font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="border-y bg-muted/50 py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-3xl font-bold">
              Simple, Transparent Pricing
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
              Start free. Upgrade when you&apos;re ready.
            </p>
            <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
              {PRICING_PLANS.map((plan) => (
                <Card
                  key={plan.name}
                  className={
                    plan.popular
                      ? "relative border-primary shadow-lg"
                      : ""
                  }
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
                      <span className="text-4xl font-bold">${plan.price}</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      or ${plan.yearlyPrice}/year (save{" "}
                      {Math.round(
                        (1 - plan.yearlyPrice / (plan.price * 12)) * 100
                      )}
                      %)
                    </p>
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
                      <Button
                        className="w-full"
                        variant={plan.popular ? "default" : "outline"}
                      >
                        Get Started
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Free tier available: 1 project, Terms of Service + Privacy Policy
              only.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="container mx-auto px-4 py-20">
          <h2 className="text-center text-3xl font-bold">
            Frequently Asked Questions
          </h2>
          <div className="mx-auto mt-12 max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t bg-primary py-20 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold">
              Ready to Get Your Legal Pages?
            </h2>
            <p className="mx-auto mt-4 max-w-xl opacity-90">
              Join hundreds of SaaS founders who trust CopyShip for their legal
              pages. Generate all your policies in under 60 seconds.
            </p>
            <Link href="/signup">
              <Button
                size="lg"
                variant="secondary"
                className="mt-8 gap-2"
              >
                Start Generating for Free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span className="font-bold">CopyShip</span>
              </Link>
              <p className="mt-4 text-sm text-muted-foreground">
                Generate legally-informed policy pages for your SaaS in 60
                seconds.
              </p>
            </div>
            <div>
              <h4 className="font-semibold">Product</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-foreground">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#faq" className="hover:text-foreground">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Legal</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/p/terms" className="hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/p/privacy" className="hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/p/cookies" className="hover:text-foreground">
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Company</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/login" className="hover:text-foreground">
                    Log In
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-foreground">
                    Sign Up
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CopyShip. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
