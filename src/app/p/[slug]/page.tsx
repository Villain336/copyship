import { notFound } from "next/navigation";
import { FileText } from "lucide-react";
import { createAdminClient } from "@/lib/supabase/admin";

export default async function PublicPolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = createAdminClient();

  const { data: page, error } = await supabase
    .from("generated_pages")
    .select("*, documents(*)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error || !page) {
    notFound();
  }

  const doc = page.documents as {
    title: string;
    content_html: string;
    user_id: string;
  };

  // Increment view count
  await supabase
    .from("generated_pages")
    .update({ view_count: (page.view_count || 0) + 1 })
    .eq("id", page.id);

  // Get branding
  const branding = (page.branding || {}) as {
    company_name?: string;
    primary_color?: string;
    logo_url?: string;
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl px-4 py-12">
        {/* Header */}
        {branding.company_name && (
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900">
              {branding.company_name}
            </h1>
          </div>
        )}

        {/* Document Title */}
        <h1 className="mb-8 text-3xl font-bold text-gray-900">{doc.title}</h1>

        {/* Document Content */}
        <div
          className="prose prose-gray max-w-none"
          dangerouslySetInnerHTML={{ __html: doc.content_html }}
        />

        {/* CopyShip Badge */}
        <div className="mt-16 border-t pt-8 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600"
          >
            <FileText className="h-3 w-3" />
            Powered by CopyShip
          </a>
        </div>
      </div>
    </div>
  );
}
