import Link from "next/link";
import { Plus, FileText, Globe, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: projects } = await supabase
    .from("projects")
    .select("*, documents(id, type, title, is_published)")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  const { data: profile } = await supabase
    .from("users")
    .select("subscription_status, subscription_plan")
    .eq("id", user!.id)
    .single();

  const plan = profile?.subscription_plan || "free";
  const projectCount = projects?.length || 0;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Manage your projects and legal documents</p>
        </div>
        <Link href="/dashboard/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> New Project
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Projects</CardDescription>
            <CardTitle className="text-2xl">{projectCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Documents Generated</CardDescription>
            <CardTitle className="text-2xl">
              {projects?.reduce((acc, p) => acc + (p.documents?.length || 0), 0) || 0}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current Plan</CardDescription>
            <CardTitle className="text-2xl capitalize">{plan}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Projects List */}
      {!projects || projects.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <FileText className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No projects yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Create your first project to start generating legal documents.
            </p>
            <Link href="/dashboard/new">
              <Button className="mt-4 gap-2">
                <Plus className="h-4 w-4" /> Create Project
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link key={project.id} href={`/dashboard/${project.id}`}>
              <Card className="transition-shadow hover:shadow-md cursor-pointer h-full">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="truncate">{project.name}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </CardTitle>
                  {project.domain && (
                    <CardDescription className="flex items-center gap-1">
                      <Globe className="h-3 w-3" />
                      {project.domain}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {project.documents?.map((doc: { id: string; type: string; title: string; is_published: boolean }) => (
                      <Badge key={doc.id} variant={doc.is_published ? "default" : "secondary"} className="text-xs">
                        {doc.type.replace(/_/g, " ")}
                      </Badge>
                    ))}
                    {(!project.documents || project.documents.length === 0) && (
                      <span className="text-xs text-muted-foreground">No documents yet</span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
