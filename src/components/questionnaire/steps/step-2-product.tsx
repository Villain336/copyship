"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { QuestionnaireData } from "@/types";

interface StepProps {
  data: QuestionnaireData;
  onChange: (updates: Partial<QuestionnaireData>) => void;
}

export function Step2ProductInfo({ data, onChange }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Information</CardTitle>
        <CardDescription>Tell us about your product or service</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="product_name">Product/Service Name</Label>
          <Input
            id="product_name"
            placeholder="My SaaS App"
            value={data.product_name || ""}
            onChange={(e) => onChange({ product_name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="product_description">Product Description</Label>
          <Textarea
            id="product_description"
            placeholder="Briefly describe what your product does..."
            value={data.product_description || ""}
            onChange={(e) => onChange({ product_description: e.target.value })}
            rows={3}
          />
        </div>
        <div className="space-y-2">
          <Label>Product Type</Label>
          <Select
            value={data.product_type || ""}
            onValueChange={(value) => onChange({ product_type: value as QuestionnaireData["product_type"] })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select product type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="saas">SaaS / Web App</SelectItem>
              <SelectItem value="mobile_app">Mobile App</SelectItem>
              <SelectItem value="api">API</SelectItem>
              <SelectItem value="marketplace">Marketplace</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-3">
          <Label>Target Audience</Label>
          <RadioGroup
            value={data.target_audience || ""}
            onValueChange={(value) => onChange({ target_audience: value as QuestionnaireData["target_audience"] })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="b2b" id="b2b" />
              <Label htmlFor="b2b" className="font-normal">B2B (Business to Business)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="b2c" id="b2c" />
              <Label htmlFor="b2c" className="font-normal">B2C (Business to Consumer)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="both" id="both" />
              <Label htmlFor="both" className="font-normal">Both</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
}
