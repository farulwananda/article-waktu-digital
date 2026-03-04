"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Loader2,
  CheckCircle2,
  AlertCircle,
  Zap,
  Lock,
  Key,
  Save,
  RefreshCw,
} from "lucide-react";

interface ProviderConfig {
  provider: "gemini" | "openai" | "deepseek";
  name: string;
  isEnabled: boolean;
  apiKey?: string;
  primaryModel?: string;
  availableModels: { value: string; label: string; isActive: boolean; isPrimary: boolean }[];
}

interface ModelData {
  value: string;
  label: string;
  isActive: boolean;
  isPrimary: boolean;
}

export default function AiProvidersPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [providers, setProviders] = useState<ProviderConfig[]>([]);
  
  // Model management states
  const [showAddModel, setShowAddModel] = useState<string | null>(null);
  const [newModel, setNewModel] = useState({ name: '', label: '' });
  const [editingModel, setEditingModel] = useState<{provider: string, value: string, label: string, isActive: boolean} | null>(null);

  const fetchProviders = async () => {
    try {
      const response = await fetch("/api/admin/ai-providers");
      if (response.ok) {
        const data = await response.json();
        setProviders(data.providers);
      }
    } catch (err) {
      setError("Failed to fetch providers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  const handleSave = async (provider: ProviderConfig) => {
    setSaving(provider.provider);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch("/api/admin/ai-providers", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: provider.provider,
          apiKey: provider.apiKey,
          isEnabled: provider.isEnabled,
          primaryModelName: provider.primaryModel,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to save");
      }

      setSuccess(`${provider.name} configuration saved!`);
      fetchProviders();
      
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(null);
    }
  };

  const updateProvider = (
    provider: ProviderConfig,
    updates: Partial<ProviderConfig>
  ) => {
    setProviders((prev) =>
      prev.map((p) => (p.provider === provider.provider ? { ...p, ...updates } : p))
    );
  };

  const handleAddModel = async (provider: ProviderConfig) => {
    if (!newModel.name || !newModel.label) return;
    
    try {
      const response = await fetch('/api/admin/ai-providers/models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: provider.provider,
          name: newModel.name,
          label: newModel.label,
          isActive: true,
        }),
      });
      
      if (response.ok) {
        fetchProviders();
        setNewModel({ name: '', label: '' });
        setShowAddModel(null);
      }
    } catch (err) {
      setError('Failed to add model');
    }
  };

  const handleToggleModel = async (
    provider: ProviderConfig,
    modelValue: string,
    currentStatus: boolean
  ) => {
    try {
      const response = await fetch('/api/admin/ai-providers/models', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: provider.provider,
          name: modelValue,
          isActive: !currentStatus,
        }),
      });
      
      if (response.ok) {
        fetchProviders();
      }
    } catch (err) {
      setError('Failed to update model');
    }
  };

  const handleDeleteModel = async (provider: ProviderConfig, modelValue: string) => {
    if (!confirm('Are you sure you want to delete this model?')) return;
    
    try {
      const response = await fetch(
        `/api/admin/ai-providers/models?provider=${provider.provider}&name=${modelValue}`,
        { method: 'DELETE' }
      );
      
      if (response.ok) {
        fetchProviders();
      }
    } catch (err) {
      setError('Failed to delete model');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">AI Providers</h1>
          <p className="text-muted-foreground">
            Configure and manage your AI providers
          </p>
        </div>
        <Button onClick={fetchProviders} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="border-green-500 text-green-700">
          <CheckCircle2 className="h-4 w-4" />
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6">
        {providers.map((provider) => (
          <Card key={provider.provider} className="border-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                      provider.isEnabled
                        ? "bg-green-100"
                        : "bg-gray-100"
                    }`}
                  >
                    <Zap
                      className={`h-5 w-5 ${
                        provider.isEnabled
                          ? "text-green-600"
                          : "text-gray-400"
                      }`}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{provider.name}</h3>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={provider.isEnabled ? "default" : "secondary"}
                        className={
                          provider.isEnabled ? "bg-green-600" : ""
                        }
                      >
                        {provider.isEnabled ? (
                          <>
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Enabled
                          </>
                        ) : (
                          <>
                            <Lock className="h-3 w-3 mr-1" />
                            Disabled
                          </>
                        )}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        Default: {provider.primaryModel || 'Not set'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Enabled</span>
                    <Switch
                      checked={provider.isEnabled}
                      onCheckedChange={(checked) =>
                        updateProvider(provider, { isEnabled: checked })
                      }
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Key className="h-4 w-4" />
                    API Key
                  </Label>
                  <Input
                    type="password"
                    placeholder={`Enter ${provider.name} API key`}
                    value={provider.apiKey || ""}
                    onChange={(e) =>
                      updateProvider(provider, { apiKey: e.target.value })
                    }
                    className="font-mono"
                  />
                  <p className="text-xs text-muted-foreground">
                    Your API key is stored securely and never exposed to the
                    client
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Primary Model (Default)</Label>
                  <select
                    value={provider.primaryModel || ""}
                    onChange={(e) =>
                      updateProvider(provider, {
                        primaryModel: e.target.value,
                      })
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    {provider.availableModels
                      .filter((m) => m.isActive)
                      .map((model) => (
                        <option key={model.value} value={model.value}>
                          {model.label} {model.isPrimary && "(Current Default)"}
                        </option>
                      ))}
                  </select>
                </div>

                {/* Models List */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Available Models</Label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowAddModel(provider.provider)}
                    >
                      + Add Model
                    </Button>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {provider.availableModels.map((model) => (
                      <div
                        key={model.value}
                        className={`flex items-center justify-between p-2 border rounded-md ${
                          model.isPrimary ? 'bg-orange-50 border-orange-200' : 'bg-gray-50'
                        }`}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            {model.isPrimary && (
                              <Badge className="bg-orange-600 text-xs">
                                Default
                              </Badge>
                            )}
                            <span className="text-sm font-medium">{model.label}</span>
                            <code className="text-xs text-muted-foreground bg-gray-200 px-1 rounded">
                              {model.value}
                            </code>
                            {!model.isActive && (
                              <Badge variant="secondary" className="text-xs">
                                Inactive
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              updateProvider(provider, { primaryModel: model.value })
                            }
                            className="h-8"
                            disabled={!model.isActive}
                            title="Set as default model"
                          >
                            {model.isPrimary ? '✓ Default' : 'Set Default'}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              handleToggleModel(provider, model.value, model.isActive)
                            }
                            className="h-8"
                          >
                            {model.isActive ? 'Disable' : 'Enable'}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              handleDeleteModel(provider, model.value)
                            }
                            className="h-8 text-red-600 hover:text-red-700"
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add Model Form */}
                {showAddModel === provider.provider && (
                  <Card className="border-2 border-orange-200 bg-orange-50">
                    <CardContent className="pt-4">
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-2">
                            <Label className="text-xs">Model Name (ID)</Label>
                            <Input
                              placeholder="e.g., gemini-3.0-pro"
                              value={newModel.name}
                              onChange={(e) =>
                                setNewModel({ ...newModel, name: e.target.value })
                              }
                              className="h-9"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs">Display Label</Label>
                            <Input
                              placeholder="e.g., Gemini 3.0 Pro (Latest)"
                              value={newModel.label}
                              onChange={(e) =>
                                setNewModel({ ...newModel, label: e.target.value })
                              }
                              className="h-9"
                            />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleAddModel(provider)}
                            className="h-9"
                          >
                            Save Model
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setShowAddModel(null);
                              setNewModel({ name: '', label: '' });
                            }}
                            className="h-9"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="flex justify-end pt-2">
                  <Button
                    onClick={() => handleSave(provider)}
                    disabled={saving === provider.provider}
                    className="min-w-[120px]"
                  >
                    {saving === provider.provider ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
