"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { createClient } from "@/lib/supabase/client";
import type { QuestionnaireData } from "@/types";
import { Step1CompanyInfo } from "./steps/step-1-company";
import { Step2ProductInfo } from "./steps/step-2-product";
import { Step3DataCollection } from "./steps/step-3-data-collection";
import { Step4DataUsage } from "./steps/step-4-data-usage";
import { Step5Payments } from "./steps/step-5-payments";
import { Step6UserContent } from "./steps/step-6-user-content";
import { Step7Geography } from "./steps/step-7-geography";
import { Step8Hosting } from "./steps/step-8-hosting";
import { Step9Preferences } from "./steps/step-9-preferences";
import { Step10Review } from "./steps/step-10-review";

const TOTAL_STEPS = 10;

interface QuestionnaireFormProps {
  projectId: string;
  initialData: QuestionnaireData;
}

export function QuestionnaireForm({ projectId, initialData }: QuestionnaireFormProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<QuestionnaireData>(initialData);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  function updateData(updates: Partial<QuestionnaireData>) {
    setData((prev) => ({ ...prev, ...updates }));
  }

  async function saveProgress() {
    setSaving(true);
    const supabase = createClient();
    await supabase
      .from("projects")
      .update({ questionnaire_data: data })
      .eq("id", projectId);
    setSaving(false);
  }

  async function handleNext() {
    await saveProgress();
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    }
  }

  function handleBack() {
    if (step > 1) setStep(step - 1);
  }

  async function handleGenerate() {
    await saveProgress();
    setSaving(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId }),
      });
      if (res.ok) {
        router.push(`/dashboard/${projectId}`);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  const stepComponents: Record<number, React.ReactNode> = {
    1: <Step1CompanyInfo data={data} onChange={updateData} />,
    2: <Step2ProductInfo data={data} onChange={updateData} />,
    3: <Step3DataCollection data={data} onChange={updateData} />,
    4: <Step4DataUsage data={data} onChange={updateData} />,
    5: <Step5Payments data={data} onChange={updateData} />,
    6: <Step6UserContent data={data} onChange={updateData} />,
    7: <Step7Geography data={data} onChange={updateData} />,
    8: <Step8Hosting data={data} onChange={updateData} />,
    9: <Step9Preferences data={data} onChange={updateData} />,
    10: <Step10Review data={data} onGenerate={handleGenerate} generating={saving} />,
  };

  const stepLabels = [
    "Company Info",
    "Product Info",
    "Data Collection",
    "Data Usage",
    "Payments",
    "User Content",
    "Geography",
    "Hosting",
    "Preferences",
    "Review",
  ];

  return (
    <div className="space-y-8">
      {/* Progress */}
      <div>
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium">
            Step {step}: {stepLabels[step - 1]}
          </span>
          <span className="text-muted-foreground">
            {step} of {TOTAL_STEPS}
          </span>
        </div>
        <Progress value={(step / TOTAL_STEPS) * 100} />
      </div>

      {/* Step Content */}
      <div className="min-h-[400px]">{stepComponents[step]}</div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t pt-6">
        <Button variant="outline" onClick={handleBack} disabled={step === 1}>
          Back
        </Button>
        <div className="flex items-center gap-2">
          {saving && <span className="text-sm text-muted-foreground">Saving...</span>}
          {step < TOTAL_STEPS && (
            <Button onClick={handleNext} disabled={saving}>
              Next
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
