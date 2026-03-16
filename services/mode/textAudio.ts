import type { ModelConfig } from "./types";
import { constructUrl, fetchThirdParty } from "./network";

export const generateText = async (
  config: ModelConfig,
  prompt: string,
): Promise<string> => {
  const targetUrl = constructUrl(config.baseUrl, config.endpoint);
  const payload = {
    model: config.modelId,
    messages: [{ role: "user", content: prompt }],
  };

  const res = await fetchThirdParty(targetUrl, "POST", payload, config, {
    timeout: 120000,
  });

  return (
    res.choices?.[0]?.message?.content ||
    res.output_text ||
    res.output?.text ||
    res.text ||
    ""
  );
};

export const generateAudio = async (
  config: ModelConfig,
  prompt: string,
): Promise<string> => {
  const targetUrl = constructUrl(config.baseUrl, config.endpoint);
  const payload = config.endpoint.includes("audio/generations")
    ? {
        model: config.modelId,
        prompt,
      }
    : {
        model: config.modelId,
        input: prompt,
        voice: "alloy",
      };

  const res = await fetchThirdParty(targetUrl, "POST", payload, config, {
    timeout: 180000,
  });

  return (
    res.audio_url ||
    res.url ||
    res.data?.url ||
    res.output?.audio_url ||
    res.output?.url ||
    ""
  );
};
