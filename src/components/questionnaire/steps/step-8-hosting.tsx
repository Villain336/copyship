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

export function Step8Hosting({ data, onChange }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hosting & Security</CardTitle>
        <CardDescription>Tell us about your infrastructure and security practices</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Hosting Provider</Label>
          <Select
            value={data.hosting_provider || ""}
            onValueChange={(value) => onChange({ hosting_provider: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select hosting provider" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="aws">AWS</SelectItem>
              <SelectItem value="gcp">Google Cloud</SelectItem>
              <SelectItem value="azure">Azure</SelectItem>
              <SelectItem value="vercel">Vercel</SelectItem>
              <SelectItem value="railway">Railway</SelectItem>
              <SelectItem value="fly">Fly.io</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Data Hosting Region</Label>
          <Select
            value={data.data_hosting_region || ""}
            onValueChange={(value) => onChange({ data_hosting_region: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="eu">European Union</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <Label>Encryption at rest?</Label>
          <RadioGroup
            value={data.encryption_at_rest || ""}
            onValueChange={(value) => onChange({ encryption_at_rest: value as QuestionnaireData["encryption_at_rest"] })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="yes" id="enc_yes" />
              <Label htmlFor="enc_yes" className="font-normal">Yes</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no" id="enc_no" />
              <Label htmlFor="enc_no" className="font-normal">No</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="not_sure" id="enc_not_sure" />
              <Label htmlFor="enc_not_sure" className="font-normal">Not sure</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Encryption in transit (SSL/TLS)?</Label>
          </div>
          <Switch
            checked={data.encryption_in_transit || false}
            onCheckedChange={(checked) => onChange({ encryption_in_transit: checked })}
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Data breach notification process?</Label>
            <p className="text-sm text-muted-foreground">Required by GDPR and many US state laws</p>
          </div>
          <Switch
            checked={data.breach_notification_process || false}
            onCheckedChange={(checked) => onChange({ breach_notification_process: checked })}
          />
        </div>
      </CardContent>
    </Card>
  );
}
