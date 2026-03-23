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

const DATA_USAGE_OPTIONS = [
  { value: "provide_service", label: "Provide the service" },
  { value: "improve_product", label: "Improve the product" },
  { value: "marketing", label: "Marketing" },
  { value: "analytics", label: "Analytics" },
  { value: "personalization", label: "Personalization" },
  { value: "fraud_prevention", label: "Fraud prevention" },
  { value: "legal_compliance", label: "Legal compliance" },
  { value: "other", label: "Other" },
];

const THIRD_PARTY_OPTIONS = [
  { value: "analytics_providers", label: "Analytics providers" },
  { value: "advertising_networks", label: "Advertising networks" },
  { value: "payment_processors", label: "Payment processors" },
  { value: "cloud_hosting", label: "Cloud hosting" },
  { value: "customer_support", label: "Customer support tools" },
  { value: "other", label: "Other" },
];

export function Step4DataUsage({ data, onChange }: StepProps) {
  const purposes = data.data_usage_purposes || [];
  const thirdParties = data.third_party_types || [];

  function toggleItem(list: string[], item: string): string[] {
    return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Usage</CardTitle>
        <CardDescription>How do you use the data you collect?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label>How do you use collected data?</Label>
          <div className="grid grid-cols-2 gap-3">
            {DATA_USAGE_OPTIONS.map((opt) => (
              <div key={opt.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`usage-${opt.value}`}
                  checked={purposes.includes(opt.value)}
                  onCheckedChange={() =>
                    onChange({ data_usage_purposes: toggleItem(purposes, opt.value) })
                  }
                />
                <Label htmlFor={`usage-${opt.value}`} className="font-normal text-sm">
                  {opt.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Share data with third parties?</Label>
            <p className="text-sm text-muted-foreground">Including service providers and partners</p>
          </div>
          <Switch
            checked={data.shares_with_third_parties || false}
            onCheckedChange={(checked) => onChange({ shares_with_third_parties: checked })}
          />
        </div>

        {data.shares_with_third_parties && (
          <div className="space-y-3">
            <Label>Third-party types</Label>
            <div className="grid grid-cols-2 gap-3">
              {THIRD_PARTY_OPTIONS.map((opt) => (
                <div key={opt.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`tp-${opt.value}`}
                    checked={thirdParties.includes(opt.value)}
                    onCheckedChange={() =>
                      onChange({ third_party_types: toggleItem(thirdParties, opt.value) })
                    }
                  />
                  <Label htmlFor={`tp-${opt.value}`} className="font-normal text-sm">
                    {opt.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Do you sell personal data?</Label>
            <p className="text-sm text-muted-foreground">Important for CCPA/CPRA compliance</p>
          </div>
          <Switch
            checked={data.sells_personal_data || false}
            onCheckedChange={(checked) => onChange({ sells_personal_data: checked })}
          />
        </div>
      </CardContent>
    </Card>
  );
}
