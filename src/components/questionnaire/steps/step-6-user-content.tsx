"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { QuestionnaireData } from "@/types";

interface StepProps {
  data: QuestionnaireData;
  onChange: (updates: Partial<QuestionnaireData>) => void;
}

export function Step6UserContent({ data, onChange }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Content & Intellectual Property</CardTitle>
        <CardDescription>How your product handles user-generated content</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Can users create or upload content?</Label>
            <p className="text-sm text-muted-foreground">Text, images, files, or other media</p>
          </div>
          <Switch
            checked={data.allows_user_content || false}
            onCheckedChange={(checked) => onChange({ allows_user_content: checked })}
          />
        </div>

        {data.allows_user_content && (
          <>
            <div className="space-y-2">
              <Label htmlFor="content_ownership">Who owns user-generated content?</Label>
              <Input
                id="content_ownership"
                placeholder="e.g., Users retain ownership, we get a license to display"
                value={data.user_content_ownership || ""}
                onChange={(e) => onChange({ user_content_ownership: e.target.value })}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <Label>Do you use user content for AI training?</Label>
                <p className="text-sm text-muted-foreground">Important disclosure for transparency</p>
              </div>
              <Switch
                checked={data.uses_content_for_ai || false}
                onCheckedChange={(checked) => onChange({ uses_content_for_ai: checked })}
              />
            </div>
          </>
        )}

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <Label>Do you have an API?</Label>
            <p className="text-sm text-muted-foreground">Public or partner API access</p>
          </div>
          <Switch
            checked={data.has_api || false}
            onCheckedChange={(checked) => onChange({ has_api: checked })}
          />
        </div>
      </CardContent>
    </Card>
  );
}
