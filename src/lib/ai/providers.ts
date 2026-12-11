/**
 * Server-only provider registry.
 * Keep this module out of Client Components.
 */
import "server-only";

export type ProviderId = "openai" | "anthropic" | "google";

export type ProviderConfig = {
  id: ProviderId;
  label: string;
  envKey: string;
  configured: boolean;
};

const providerDefinitions: Array<Omit<ProviderConfig, "configured">> = [
  { id: "openai", label: "OpenAI", envKey: "OPENAI_API_KEY" },
  { id: "anthropic", label: "Anthropic", envKey: "ANTHROPIC_API_KEY" },
  { id: "google", label: "Google Gemini", envKey: "GOOGLE_GENERATIVE_AI_API_KEY" }
];

export function getAvailableProviders(): ProviderConfig[] {
  return providerDefinitions.map((provider) => ({
    ...provider,
    configured: Boolean(process.env[provider.envKey])
  }));
}

export function getProviderSecret(providerId: ProviderId): string | undefined {
  const provider = providerDefinitions.find((item) => item.id === providerId);
  return provider ? process.env[provider.envKey] : undefined;
}
