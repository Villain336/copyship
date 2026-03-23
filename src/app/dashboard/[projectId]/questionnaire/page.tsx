import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { QuestionnaireForm } from "@/components/questionnaire/questionnaire-form";

export default async function QuestionnairePage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const supabase = await createClient();

  const { data: project, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", projectId)
    .single();

  if (error || !project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold">Questionnaire</h1>
      <p className="mt-2 text-muted-foreground">
        Answer these questions to generate customized legal documents for{" "}
        <strong>{project.name}</strong>.
      </p>
      <div className="mt-8">
        <QuestionnaireForm
          projectId={projectId}
          initialData={project.questionnaire_data || {}}
        />
      </div>
    </div>
  );
}
