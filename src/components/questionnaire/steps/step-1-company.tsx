"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { QuestionnaireData } from "@/types";

interface StepProps {
  data: QuestionnaireData;
  onChange: (updates: Partial<QuestionnaireData>) => void;
}

export function Step1CompanyInfo({ data, onChange }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Company Information</CardTitle>
        <CardDescription>Tell us about your company or business entity</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="company_legal_name">Company Legal Name</Label>
          <Input
            id="company_legal_name"
            placeholder="Acme Inc."
            value={data.company_legal_name || ""}
            onChange={(e) => onChange({ company_legal_name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company_type">Company Type</Label>
          <Select
            value={data.company_type || ""}
            onValueChange={(value) => onChange({ company_type: value as QuestionnaireData["company_type"] })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select company type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="llc">LLC</SelectItem>
              <SelectItem value="c_corp">C-Corp</SelectItem>
              <SelectItem value="s_corp">S-Corp</SelectItem>
              <SelectItem value="sole_proprietor">Sole Proprietor</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="incorporation_state">State/Country of Incorporation</Label>
          <Input
            id="incorporation_state"
            placeholder="Delaware, US"
            value={data.incorporation_state || ""}
            onChange={(e) => onChange({ incorporation_state: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="business_address">Business Address</Label>
          <Input
            id="business_address"
            placeholder="123 Main St, City, State, ZIP"
            value={data.business_address || ""}
            onChange={(e) => onChange({ business_address: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="website_url">Website URL</Label>
          <Input
            id="website_url"
            placeholder="https://myapp.com"
            value={data.website_url || ""}
            onChange={(e) => onChange({ website_url: e.target.value })}
          />
        </div>
      </CardContent>
    </Card>
  );
}
