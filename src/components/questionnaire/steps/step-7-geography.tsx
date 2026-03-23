"use client";

import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { QuestionnaireData } from "@/types";

interface StepProps {
  data: QuestionnaireData;
  onChange: (updates: Partial<QuestionnaireData>) => void;
}

const LOCATION_OPTIONS = [
  { value: "us", label: "United States" },
  { value: "eu", label: "EU/EEA" },
  { value: "uk", label: "United Kingdom" },
  { value: "california", label: "California" },
  { value: "canada", label: "Canada" },
  { value: "australia", label: "Australia" },
  { value: "brazil", label: "Brazil" },
  { value: "other", label: "Other" },
];

export function Step7Geography({ data, onChange }: StepProps) {
  const locations = data.user_locations || [];

  function toggleLocation(location: string) {
    const updated = locations.includes(location)
      ? locations.filter((l) => l !== location)
      : [...locations, location];

    const needsGdpr = updated.includes("eu") || updated.includes("uk");
    const needsCcpa = updated.includes("california") || updated.includes("us");

    onChange({
      user_locations: updated,
      needs_gdpr: needsGdpr,
      needs_ccpa: needsCcpa,
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Geography & Compliance</CardTitle>
        <CardDescription>Where are your users located? This determines compliance requirements.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label>Where are your users?</Label>
          <div className="grid grid-cols-2 gap-3">
            {LOCATION_OPTIONS.map((opt) => (
              <div key={opt.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`loc-${opt.value}`}
                  checked={locations.includes(opt.value)}
                  onCheckedChange={() => toggleLocation(opt.value)}
                />
                <Label htmlFor={`loc-${opt.value}`} className="font-normal text-sm">
                  {opt.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Auto-detected compliance */}
        {(data.needs_gdpr || data.needs_ccpa) && (
          <div className="rounded-lg bg-muted p-4 space-y-2">
            <Label className="text-sm font-medium">Auto-detected compliance requirements:</Label>
            <div className="flex gap-2 flex-wrap">
              {data.needs_gdpr && <Badge>GDPR (EU/UK)</Badge>}
              {data.needs_ccpa && <Badge>CCPA/CPRA (California)</Badge>}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label>Industry-Specific Requirements</Label>
          <Select
            value={data.industry_requirements || "none"}
            onValueChange={(value) => onChange({ industry_requirements: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select if applicable" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="healthcare">Healthcare (HIPAA)</SelectItem>
              <SelectItem value="finance">Finance</SelectItem>
              <SelectItem value="education">Education (FERPA)</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
