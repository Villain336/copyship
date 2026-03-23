import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { documentId } = await request.json();

    const { data: doc, error: docError } = await supabase
      .from("documents")
      .select("*, projects(name, domain)")
      .eq("id", documentId)
      .eq("user_id", user.id)
      .single();

    if (docError || !doc) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    // Generate slug from project name and document type
    const projectName = (doc.projects as { name: string })?.name || "project";
    const slug = `${projectName}-${doc.type}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    // Check if page already exists
    const { data: existingPage } = await supabase
      .from("generated_pages")
      .select("id")
      .eq("document_id", documentId)
      .single();

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const publishedUrl = `${appUrl}/p/${slug}`;

    if (existingPage) {
      // Update existing
      await supabase
        .from("generated_pages")
        .update({ slug, is_active: true })
        .eq("id", existingPage.id);
    } else {
      // Create new
      const { error: pageError } = await supabase
        .from("generated_pages")
        .insert({
          document_id: documentId,
          slug,
          branding: {},
          is_active: true,
        });

      if (pageError) {
        // If slug collision, add a random suffix
        const uniqueSlug = `${slug}-${Math.random().toString(36).substring(2, 6)}`;
        await supabase
          .from("generated_pages")
          .insert({
            document_id: documentId,
            slug: uniqueSlug,
            branding: {},
            is_active: true,
          });

        const uniqueUrl = `${appUrl}/p/${uniqueSlug}`;
        await supabase
          .from("documents")
          .update({ is_published: true, published_url: uniqueUrl })
          .eq("id", documentId);

        return NextResponse.json({ url: uniqueUrl });
      }
    }

    await supabase
      .from("documents")
      .update({ is_published: true, published_url: publishedUrl })
      .eq("id", documentId);

    return NextResponse.json({ url: publishedUrl });
  } catch (error) {
    console.error("Publish error:", error);
    return NextResponse.json({ error: "Publish failed" }, { status: 500 });
  }
}
