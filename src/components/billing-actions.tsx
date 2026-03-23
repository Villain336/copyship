"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface BillingActionsProps {
  plan: string;
  status: string;
}

export function BillingActions({ plan }: BillingActionsProps) {
  const [loading, setLoading] = useState(false);

  async function handleManageBilling() {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setLoading(false);
    }
  }

  async function handleUpgrade(planId: string) {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setLoading(false);
    }
  }

  if (plan === "free") {
    return (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          You&apos;re on the free plan. Upgrade to unlock all features.
        </p>
        <div className="flex gap-2">
          <Button onClick={() => handleUpgrade("starter")} disabled={loading}>
            Upgrade to Starter ($19/mo)
          </Button>
          <Button variant="outline" onClick={() => handleUpgrade("pro")} disabled={loading}>
            Upgrade to Pro ($39/mo)
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Manage your subscription, update payment method, or cancel.
      </p>
      <Button onClick={handleManageBilling} disabled={loading}>
        {loading ? "Loading..." : "Manage Billing"}
      </Button>
    </div>
  );
}
