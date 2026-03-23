"use client";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { QuestionnaireData } from "@/types";

interface StepProps {
  data: QuestionnaireData;
  onChange: (updates: Partial<QuestionnaireData>) => void;
}

export function Step5Payments({ data, onChange }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payments & Billing</CardTitle>
        <CardDescription>Tell us about your payment setup</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Do you accept payments?</Label>
            <p className="text-sm text-muted-foreground">Through your product or service</p>
          </div>
          <Switch
            checked={data.accepts_payments || false}
            onCheckedChange={(checked) => onChange({ accepts_payments: checked })}
          />
        </div>

        {data.accepts_payments && (
          <>
            <div className="space-y-2">
              <Label>Payment Processor</Label>
              <Select
                value={data.payment_processor || ""}
                onValueChange={(value) => onChange({ payment_processor: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select payment processor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stripe">Stripe</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="lemon_squeezy">Lemon Squeezy</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Billing Model</Label>
              <RadioGroup
                value={data.billing_model || ""}
                onValueChange={(value) => onChange({ billing_model: value as QuestionnaireData["billing_model"] })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="subscription" id="subscription" />
                  <Label htmlFor="subscription" className="font-normal">Subscription</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="one_time" id="one_time" />
                  <Label htmlFor="one_time" className="font-normal">One-time purchase</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="usage_based" id="usage_based" />
                  <Label htmlFor="usage_based" className="font-normal">Usage-based</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="freemium" id="freemium" />
                  <Label htmlFor="freemium" className="font-normal">Freemium</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <Label>Do you offer refunds?</Label>
              </div>
              <Switch
                checked={data.offers_refunds || false}
                onCheckedChange={(checked) => onChange({ offers_refunds: checked })}
              />
            </div>

            {data.offers_refunds && (
              <>
                <div className="space-y-2">
                  <Label>Refund Window</Label>
                  <Select
                    value={data.refund_window || ""}
                    onValueChange={(value) => onChange({ refund_window: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select refund window" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7">7 days</SelectItem>
                      <SelectItem value="14">14 days</SelectItem>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="60">60 days</SelectItem>
                      <SelectItem value="90">90 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>Refund Conditions</Label>
                  <RadioGroup
                    value={data.refund_conditions || ""}
                    onValueChange={(value) => onChange({ refund_conditions: value as QuestionnaireData["refund_conditions"] })}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="any_reason" id="any_reason" />
                      <Label htmlFor="any_reason" className="font-normal">Any reason (no questions asked)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="defective_only" id="defective_only" />
                      <Label htmlFor="defective_only" className="font-normal">Defective service only</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="case_by_case" id="case_by_case" />
                      <Label htmlFor="case_by_case" className="font-normal">Case-by-case basis</Label>
                    </div>
                  </RadioGroup>
                </div>
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
