import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, Plus, ExternalLink, Edit, Eye } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const DOC_TYPE_LABELS: Record<string, string> = {
  terms_of_service: "Terms of Service",
  privacy_policy: "Privacy Policy",
  cookie_policy: "Cookie Policy",
  acceptable_use: "Acceptable Use Policy",
  dmca: "DMCA Policy",
  refund_policy: "Refund Policy",
};

export default async function ProjectPage({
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

  const { data: documents } = await supabase
    .from("documents")
    .select("*")
    .eq("project_id", projectId)
    .order("created_at", { ascending: true });

  const hasQuestionnaire = Object.keys(project.questionnaire_data || {}).length > 0;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{project.name}</h1>
          {project.domain && (
            <p className="text-muted-foreground">{project.domain}</p>
          )}
        </div>
        <div className="flex gap-2">
          <Link href={`/dashboard/${projectId}/questionnaire`}>
            <Button variant="outline" className="gap-2">
              <Edit className="h-4 w-4" />
              {hasQuestionnaire ? "Edit Questionnaire" : "Start Questionnaire"}
            </Button>
          </Link>
        </div>
      </div>

      {!hasQuestionnaire && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <FileText className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">Complete the questionnaire</h3>
            <p className="mt-2 text-center text-sm text-muted-foreground max-w-md">
              Fill out the questionnaire to provide information about your business. This data is used to generate your legal documents.
            </p>
            <Link href={`/dashboard/${projectId}/questionnaire`}>
              <Button className="mt-4 gap-2">
                <Plus className="h-4 w-4" /> Start Questionnaire
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {hasQuestionnaire && (!documents || documents.length === 0) && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <FileText className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">Ready to generate</h3>
            <p className="mt-2 text-center text-sm text-muted-foreground max-w-md">
              Your questionnaire is complete. Go back to the last step to select and generate your documents.
            </p>
            <Link href={`/dashboard/${projectId}/questionnaire`}>
              <Button className="mt-4">Generate Documents</Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {documents && documents.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Generated Documents</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {documents.map((doc) => (
              <Card key={doc.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">
                      {DOC_TYPE_LABELS[doc.type] || doc.type}
                    </CardTitle>
                    <Badge variant={doc.is_published ? "default" : "secondary"}>
                      {doc.is_published ? "Published" : "Draft"}
                    </Badge>
                  </div>
                  <CardDescription>Version {doc.version}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Link href={`/dashboard/${projectId}/documents/${doc.id}`}>
                      <Button variant="outline" size="sm" className="gap-1">
                        <Eye className="h-3 w-3" /> View
                      </Button>
                    </Link>
                    {doc.is_published && doc.published_url && (
                      <Link href={doc.published_url} target="_blank">
                        <Button variant="outline" size="sm" className="gap-1">
                          <ExternalLink className="h-3 w-3" /> Live Page
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
