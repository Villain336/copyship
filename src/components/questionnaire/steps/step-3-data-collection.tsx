"use client";

import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { QuestionnaireData } from "@/types";

interface StepProps {
  data: QuestionnaireData;
  onChange: (updates: Partial<QuestionnaireData>) => void;
}

const PERSONAL_DATA_OPTIONS = [
  { value: "name", label: "Name" },
  { value: "email", label: "Email address" },
  { value: "phone", label: "Phone number" },
  { value: "address", label: "Physical address" },
  { value: "payment_info", label: "Payment information" },
  { value: "ip_address", label: "IP address" },
  { value: "device_info", label: "Device information" },
  { value: "usage_data", label: "Usage data" },
  { value: "cookies", label: "Cookies" },
  { value: "location", label: "Location data" },
  { value: "biometric", label: "Biometric data" },
  { value: "health", label: "Health data" },
  { value: "other", label: "Other" },
];

const ANALYTICS_OPTIONS = [
  { value: "google_analytics", label: "Google Analytics" },
  { value: "mixpanel", label: "Mixpanel" },
  { value: "amplitude", label: "Amplitude" },
  { value: "posthog", label: "PostHog" },
  { value: "plausible", label: "Plausible" },
  { value: "other", label: "Other" },
];

export function Step3DataCollection({ data, onChange }: StepProps) {
  const collected = data.personal_data_collected || [];
  const analytics = data.analytics_tools || [];

  function toggleItem(list: string[], item: string): string[] {
    return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Collection</CardTitle>
        <CardDescription>What personal data does your product collect?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label>Personal Data Collected</Label>
          <div className="grid grid-cols-2 gap-3">
            {PERSONAL_DATA_OPTIONS.map((opt) => (
              <div key={opt.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`data-${opt.value}`}
                  checked={collected.includes(opt.value)}
                  onCheckedChange={() =>
                    onChange({ personal_data_collected: toggleItem(collected, opt.value) })
                  }
                />
                <Label htmlFor={`data-${opt.value}`} className="font-normal text-sm">
                  {opt.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Collect data from children under 13?</Label>
            <p className="text-sm text-muted-foreground">This triggers COPPA compliance requirements</p>
          </div>
          <Switch
            checked={data.collects_children_data || false}
            onCheckedChange={(checked) => onChange({ collects_children_data: checked })}
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Use cookies or tracking technologies?</Label>
            <p className="text-sm text-muted-foreground">Including session cookies, localStorage, pixels, etc.</p>
          </div>
          <Switch
            checked={data.uses_cookies || false}
            onCheckedChange={(checked) => onChange({ uses_cookies: checked })}
          />
        </div>

        <div className="space-y-3">
          <Label>Analytics Tools Used</Label>
          <div className="grid grid-cols-2 gap-3">
            {ANALYTICS_OPTIONS.map((opt) => (
              <div key={opt.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`analytics-${opt.value}`}
                  checked={analytics.includes(opt.value)}
                  onCheckedChange={() =>
                    onChange({ analytics_tools: toggleItem(analytics, opt.value) })
                  }
                />
                <Label htmlFor={`analytics-${opt.value}`} className="font-normal text-sm">
                  {opt.label}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
