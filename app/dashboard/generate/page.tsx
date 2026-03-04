"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FormInput } from "@/components";
import {
  Loader2,
  CheckCircle2,
  AlertCircle,
  FileText,
  Sparkles,
  Clock,
  Zap,
  Lock,
} from "lucide-react";
import { AIProvider } from "@/lib/ai/providers";

interface ProviderConfig {
  provider: AIProvider;
  name: string;
  isEnabled: boolean;
  primaryModel?: string;
  availableModels: { value: string; label: string; isActive: boolean; isPrimary: boolean }[];
}

export default function GenerateArticlePage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [articleContent, setArticleContent] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [providers, setProviders] = useState<ProviderConfig[]>([]);
  const [loadingProviders, setLoadingProviders] = useState(true);

  // Form states
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [tone, setTone] = useState("");
  const [wordCount, setWordCount] = useState(500);
  const [mainKeyword, setMainKeyword] = useState("");
  const [secondaryKeywords, setSecondaryKeywords] = useState("");
  const [provider, setProvider] = useState<AIProvider>("gemini");
  const [model, setModel] = useState("");

  // Fetch providers on mount
  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const response = await fetch("/api/admin/ai-providers");
        if (response.ok) {
          const data = await response.json();
          setProviders(data.providers);
          // Set default provider to first enabled one with primary model
          const enabledProvider = data.providers.find((p: ProviderConfig) => p.isEnabled && p.primaryModel);
          if (enabledProvider) {
            setProvider(enabledProvider.provider);
            setModel(enabledProvider.primaryModel || '');
          }
        }
      } catch (err) {
        console.error("Failed to fetch providers:", err);
      } finally {
        setLoadingProviders(false);
      }
    };

    fetchProviders();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if provider is enabled
    const selectedProvider = providers.find(p => p.provider === provider);
    if (!selectedProvider?.isEnabled) {
      setError("AI Provider ini belum diaktifkan. Hubungi admin.");
      return;
    }

    setLoading(true);
    setError(null);
    setArticleContent("");
    setIsStreaming(true);

    try {
      const response = await fetch("/api/article", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          audience,
          tone,
          wordCount,
          mainKeyword,
          secondaryKeywords: secondaryKeywords.split(",").map((k) => k.trim()).filter(Boolean),
          provider,
          model: model || selectedProvider.primaryModel,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate article");
      }

      // Simulate streaming effect
      const fullContent = data.content || data.article;
      let currentContent = "";
      const words = fullContent.split(" ");
      
      for (let i = 0; i < words.length; i++) {
        currentContent += (i > 0 ? " " : "") + words[i];
        setArticleContent(currentContent);
        await new Promise((resolve) => setTimeout(resolve, 30)); // 30ms per word
      }

      setIsStreaming(false);
    } catch (err: any) {
      setError(err.message || "An error occurred");
      setIsStreaming(false);
    } finally {
      setLoading(false);
    }
  };

  const wordCountValue = articleContent.trim().split(/\s+/).filter(Boolean).length;

  const currentProviderConfig = providers.find(p => p.provider === provider);

  return (
    <div className="h-[calc(100vh-8rem)]">
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-orange-600 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Generate Article</h1>
            <p className="text-muted-foreground">
              Create SEO-optimized articles with AI
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-12rem)]">
        {/* LEFT: Form Input */}
        <Card className="border-2 shadow-lg overflow-hidden flex flex-col">
          <CardHeader className="border-b-2 bg-gradient-to-r from-orange-50 to-white">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-orange-600" />
              <h2 className="text-xl font-bold">Article Settings</h2>
            </div>
          </CardHeader>
          <CardContent className="pt-6 flex-1 overflow-y-auto">
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <Alert variant="destructive" className="text-sm">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <FormInput
                topic={topic}
                setTopic={setTopic}
                audience={audience as any}
                setAudience={setAudience}
                tone={tone as any}
                setTone={setTone}
                wordCount={wordCount as any}
                setWordCount={setWordCount}
                mainKeyword={mainKeyword}
                setMainKeyword={setMainKeyword}
                secondaryKeywords={secondaryKeywords}
                setSecondaryKeywords={setSecondaryKeywords}
                errors={{}}
              />

              {/* AI Provider Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Zap className="h-4 w-4 text-orange-600" />
                  AI Provider
                </label>
                <select
                  value={provider}
                  onChange={(e) => {
                    const selectedProvider = providers.find(p => p.provider === e.target.value);
                    if (selectedProvider?.isEnabled) {
                      setProvider(e.target.value as AIProvider);
                      setModel(selectedProvider.primaryModel || '');
                    }
                  }}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {loadingProviders ? (
                    <option>Loading...</option>
                  ) : (
                    providers.map((p) => (
                      <option 
                        key={p.provider} 
                        value={p.provider}
                        disabled={!p.isEnabled}
                      >
                        {p.name} {!p.isEnabled && " (Not Configured)"}
                      </option>
                    ))
                  )}
                </select>
              </div>

              {/* Model Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Model</label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  disabled={!currentProviderConfig?.isEnabled}
                >
                  {currentProviderConfig?.availableModels
                    .filter((m) => m.isActive)
                    .map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label} {m.isPrimary && '(Default)'}
                      </option>
                    ))}
                </select>
                {!currentProviderConfig?.isEnabled && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Lock className="h-3 w-3" />
                    Configure provider to select models
                  </p>
                )}
              </div>

              <div className="flex gap-3 pt-4 sticky bottom-0 bg-white pb-4">
                <Button 
                  type="submit" 
                  className="flex-1 bg-orange-600 hover:bg-orange-700" 
                  disabled={loading || isStreaming || !currentProviderConfig?.isEnabled}
                >
                  {loading || isStreaming ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {isStreaming ? "Generating..." : "Processing..."}
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate Article
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/dashboard/articles")}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* RIGHT: Live Preview */}
        <Card className="border-2 shadow-lg overflow-hidden flex flex-col bg-gradient-to-b from-gray-50 to-white">
          <CardHeader className="border-b-2 bg-gradient-to-r from-green-50 to-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-600" />
                <h2 className="text-xl font-bold">Live Preview</h2>
              </div>
              <div className="flex items-center gap-2">
                {isStreaming && (
                  <Badge variant="secondary" className="animate-pulse">
                    <Clock className="h-3 w-3 mr-1" />
                    Generating
                  </Badge>
                )}
                {articleContent && !isStreaming && (
                  <Badge className="bg-green-600">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Complete
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0 flex-1 overflow-hidden flex flex-col">
            <ScrollArea className="flex-1 p-6">
              {articleContent ? (
                <div className="prose prose-sm max-w-none">
                  <article className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                    {articleContent}
                  </article>
                  <div className="mt-6 pt-4 border-t">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        {wordCountValue} words
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {Math.ceil(wordCountValue / 200)} min read
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground py-12">
                  <div className="h-20 w-20 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                    <Sparkles className="h-10 w-10 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No Article Yet</h3>
                  <p className="text-sm max-w-xs">
                    Fill in the form on the left and click "Generate Article" to see the preview here
                  </p>
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
