"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Copy, Download, Globe, Check } from "lucide-react";
interface DocumentViewerProps {
  document: {
    id: string;
    title: string;
    type: string;
    content_html: string;
    content_markdown: string;
    is_published: boolean;
    published_url: string | null;
    version: number;
  };
  projectId: string;
}

export function DocumentViewer({ document: doc }: DocumentViewerProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [isPublished, setIsPublished] = useState(doc.is_published);
  const [publishedUrl, setPublishedUrl] = useState(doc.published_url);

  async function copyToClipboard(text: string, type: string) {
    await navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  }

  async function handlePublish() {
    setPublishing(true);
    try {
      const res = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentId: doc.id }),
      });
      const data = await res.json();
      if (data.url) {
        setIsPublished(true);
        setPublishedUrl(data.url);
      }
    } finally {
      setPublishing(false);
    }
  }

  async function handleExport(format: string) {
    const res = await fetch("/api/export", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ documentId: doc.id, format }),
    });

    if (format === "html" || format === "markdown") {
      const data = await res.json();
      const blob = new Blob([data.content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = window.document.createElement("a");
      a.href = url;
      a.download = `${doc.type}.${format === "html" ? "html" : "md"}`;
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  return (
    <div className="space-y-6">
      {/* Actions Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="gap-1"
          onClick={() => copyToClipboard(doc.content_html, "html")}
        >
          {copied === "html" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          Copy HTML
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="gap-1"
          onClick={() => copyToClipboard(doc.content_markdown, "md")}
        >
          {copied === "md" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          Copy Markdown
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="gap-1"
          onClick={() => handleExport("html")}
        >
          <Download className="h-3 w-3" /> Download HTML
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="gap-1"
          onClick={() => handleExport("markdown")}
        >
          <Download className="h-3 w-3" /> Download Markdown
        </Button>
        <div className="flex-1" />
        {isPublished ? (
          <div className="flex items-center gap-2">
            <Badge>Published</Badge>
            {publishedUrl && (
              <a href={publishedUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-1">
                  <Globe className="h-3 w-3" /> View Live
                </Button>
              </a>
            )}
          </div>
        ) : (
          <Button size="sm" className="gap-1" onClick={handlePublish} disabled={publishing}>
            <Globe className="h-3 w-3" />
            {publishing ? "Publishing..." : "Publish"}
          </Button>
        )}
      </div>

      {/* Document Content */}
      <Tabs defaultValue="preview">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="html">HTML</TabsTrigger>
          <TabsTrigger value="markdown">Markdown</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <Card>
            <CardContent className="prose prose-sm max-w-none p-8">
              <div dangerouslySetInnerHTML={{ __html: doc.content_html }} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="html">
          <Card>
            <CardContent className="p-4">
              <pre className="overflow-auto rounded bg-muted p-4 text-xs">
                <code>{doc.content_html}</code>
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="markdown">
          <Card>
            <CardContent className="p-4">
              <pre className="overflow-auto rounded bg-muted p-4 text-xs whitespace-pre-wrap">
                <code>{doc.content_markdown}</code>
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
