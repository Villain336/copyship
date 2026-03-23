"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { QuestionnaireData } from "@/types";

interface StepProps {
  data: QuestionnaireData;
  onChange: (updates: Partial<QuestionnaireData>) => void;
}

export function Step9Preferences({ data, onChange }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Additional Preferences</CardTitle>
        <CardDescription>Customize how your documents are generated</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label>Document Tone</Label>
          <RadioGroup
            value={data.document_tone || "balanced"}
            onValueChange={(value) => onChange({ document_tone: value as QuestionnaireData["document_tone"] })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="formal" id="formal" />
              <Label htmlFor="formal" className="font-normal">Formal / Legal</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="plain_english" id="plain_english" />
              <Label htmlFor="plain_english" className="font-normal">Plain English</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="balanced" id="balanced" />
              <Label htmlFor="balanced" className="font-normal">Balanced</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Include DMCA Takedown Page?</Label>
            <p className="text-sm text-muted-foreground">Copyright infringement notice process</p>
          </div>
          <Switch
            checked={data.include_dmca !== false}
            onCheckedChange={(checked) => onChange({ include_dmca: checked })}
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Include Acceptable Use Policy?</Label>
            <p className="text-sm text-muted-foreground">Rules for how users interact with your platform</p>
          </div>
          <Switch
            checked={data.include_aup !== false}
            onCheckedChange={(checked) => onChange({ include_aup: checked })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="governing_law">Governing Law (State/Country)</Label>
          <Input
            id="governing_law"
            placeholder="e.g., State of Delaware, United States"
            value={data.governing_law || ""}
            onChange={(e) => onChange({ governing_law: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Dispute Resolution Method</Label>
          <Select
            value={data.dispute_resolution || ""}
            onValueChange={(value) => onChange({ dispute_resolution: value as QuestionnaireData["dispute_resolution"] })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select method" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="courts">Courts</SelectItem>
              <SelectItem value="arbitration">Binding Arbitration</SelectItem>
              <SelectItem value="mediation">Mediation</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Include Class Action Waiver?</Label>
            <p className="text-sm text-muted-foreground">Require disputes to be resolved individually</p>
          </div>
          <Switch
            checked={data.class_action_waiver || false}
            onCheckedChange={(checked) => onChange({ class_action_waiver: checked })}
          />
        </div>
      </CardContent>
    </Card>
  );
}
