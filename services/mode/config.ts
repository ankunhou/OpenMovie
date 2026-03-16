import { EnvConfig } from "../env";
import type { ModelDef, ModelConfig } from "./types";

export type { ModelConfig };

const CUSTOM_MODELS_KEY = "CUSTOM_MODEL_REGISTRY";
const DELETED_MODELS_KEY = "DELETED_MODELS";

const loadCustomModels = (): Record<string, ModelDef> => {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(CUSTOM_MODELS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

const loadDeletedModels = (): Set<string> => {
  if (typeof window === "undefined") return new Set();
  try {
    const stored = localStorage.getItem(DELETED_MODELS_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
};

const customModels = loadCustomModels();
const deletedModels = loadDeletedModels();

const createModel = (
  id: string,
  name: string,
  type: ModelDef["type"],
  category: ModelDef["category"],
  defaultEndpoint: string,
  defaultQueryEndpoint?: string,
  defaultDownloadEndpoint?: string,
): ModelDef => ({
  id,
  name,
  type,
  category,
  defaultEndpoint,
  defaultQueryEndpoint,
  defaultDownloadEndpoint,
});

const CHAT_ENDPOINT = "/v1/chat/completions";
const IMAGE_ENDPOINT = "/v1/images/generations";
const AUDIO_SPEECH_ENDPOINT = "/v1/audio/speech";
const AUDIO_GENERATIONS_ENDPOINT = "/v1/audio/generations";
const VIDEO_ENDPOINT = "/v2/videos/generations";
const VIDEO_QUERY_ENDPOINT = "/v2/videos/generations/{id}";
const ALIBAILIAN_VIDEO_ENDPOINT =
  "/alibailian/api/v1/services/aigc/video-generation/video-synthesis";
const ALIBAILIAN_VIDEO_QUERY_ENDPOINT = "/alibailian/api/v1/tasks/{id}";

const IMAGE_MODELS: Array<[string, ModelDef]> = [
  ["BananaPro", createModel("gemini-3-pro-image-preview", "Banana Pro", "CHAT", "IMAGE", CHAT_ENDPOINT)],
  ["Banana", createModel("gemini-2.5-flash-image-preview", "Banana", "CHAT", "IMAGE", CHAT_ENDPOINT)],
  ["Banana 2", createModel("nano-banana-2", "Banana 2", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Banana 2 2K", createModel("nano-banana-2-2k", "Banana 2 2K", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Banana 2 4K", createModel("nano-banana-2-4k", "Banana 2 4K", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Banana HD", createModel("nano-banana-hd", "Banana HD", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Banana Pro Edit", createModel("gemini-3-pro-image-preview", "Banana Pro Edit", "CHAT", "IMAGE", CHAT_ENDPOINT)],
  ["Flux2", createModel("flux-kontext-pro", "Flux 2", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Flux Kontext Max", createModel("flux-kontext-max", "Flux Kontext Max", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Flux 2 Max", createModel("flux-2-max", "Flux 2 Max", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Flux 2 Flex", createModel("flux-2-flex", "Flux 2 Flex", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Flux Dev", createModel("flux-dev", "Flux Dev", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Flux Pro", createModel("flux-pro", "Flux Pro", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Flux Pro Max", createModel("flux-pro-max", "Flux Pro Max", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["GPT Image 1", createModel("gpt-image-1", "GPT Image 1", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["GPT Image 1.5", createModel("gpt-image-1.5", "GPT Image 1.5", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["GPT Image 1 Mini", createModel("gpt-image-1-mini", "GPT Image 1 Mini", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["GPT 4o Image", createModel("gpt-4o-image", "GPT 4o Image", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["GPT 4o Image VIP", createModel("gpt-4o-image-vip", "GPT 4o Image VIP", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Sora Image", createModel("sora_image", "Sora Image", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Sora Image VIP", createModel("sora_image-vip", "Sora Image VIP", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["即梦 4.5", createModel("doubao-seedream-4-5-251128", "Jimeng 4.5", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["即梦 4", createModel("doubao-seedream-4-0-250828", "Jimeng 4", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["即梦 3", createModel("doubao-seedream-3-0-t2i-250415", "Jimeng 3", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["即梦 Edit 3", createModel("doubao-seededit-3-0-i2i-250628", "Jimeng Edit 3", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["MJ", createModel("mj_modal", "Midjourney", "MJ_MODAL", "IMAGE", "/mj/submit/modal")],
  ["Zimage", createModel("z-image-turbo", "Qwen Zimage", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Ideogram", createModel("ideogram-generate-v3", "Ideogram", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Recraft", createModel("recraftv3", "Recraft", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Qwen Image", createModel("qwen-image", "Qwen Image", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Qwenedit", createModel("qwen-image-edit", "Qwen Edit", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Qwen Image Max", createModel("qwen-image-max", "Qwen Image Max", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Qwen Image Edit Max", createModel("qwen-image-edit-max", "Qwen Image Edit Max", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["KlingImage", createModel("kling-image", "Kling Image", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Kling Image V2", createModel("kling-image-v2", "Kling Image V2", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Kling Image V2.1", createModel("kling-image-v2-1", "Kling Image V2.1", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Grok 4.1 Image", createModel("grok-4.1-image", "Grok 4.1 Image", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Grok 4.2 Image", createModel("grok-4.2-image", "Grok 4.2 Image", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
  ["Stable Diffusion", createModel("stable-diffusion", "Stable Diffusion", "IMAGE_GEN", "IMAGE", IMAGE_ENDPOINT)],
];

const CHAT_MODELS: Array<[string, ModelDef]> = [
  ["GPT 5.4", createModel("gpt-5.4", "GPT 5.4", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 5.4 Pro", createModel("gpt-5.4-pro", "GPT 5.4 Pro", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 5.3 Chat", createModel("gpt-5.3-chat-latest", "GPT 5.3 Chat", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 5.3 Codex", createModel("gpt-5.3-codex", "GPT 5.3 Codex", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 5.2", createModel("gpt-5.2", "GPT 5.2", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 5.2 Pro", createModel("gpt-5.2-pro", "GPT 5.2 Pro", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 5.1", createModel("gpt-5.1", "GPT 5.1", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 5", createModel("gpt-5", "GPT 5", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 5 Mini", createModel("gpt-5-mini", "GPT 5 Mini", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 5 Nano", createModel("gpt-5-nano", "GPT 5 Nano", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 4.1", createModel("gpt-4.1", "GPT 4.1", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 4.1 Mini", createModel("gpt-4.1-mini", "GPT 4.1 Mini", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 4.1 Nano", createModel("gpt-4.1-nano", "GPT 4.1 Nano", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 4o", createModel("gpt-4o", "GPT 4o", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GPT 4o Mini", createModel("gpt-4o-mini", "GPT 4o Mini", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Claude Sonnet 4.6", createModel("claude-sonnet-4-6", "Claude Sonnet 4.6", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Claude Opus 4.6", createModel("claude-opus-4-6", "Claude Opus 4.6", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Claude Sonnet 4.5", createModel("claude-sonnet-4-5-20250929", "Claude Sonnet 4.5", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Claude Haiku 4.5", createModel("claude-haiku-4-5-20251001", "Claude Haiku 4.5", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Claude Opus 4.1", createModel("claude-opus-4-1-20250805", "Claude Opus 4.1", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Claude 3.7 Sonnet", createModel("claude-3-7-sonnet", "Claude 3.7 Sonnet", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Gemini 3.1 Pro", createModel("gemini-3.1-pro-preview", "Gemini 3.1 Pro", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Gemini 3.1 Flash Lite", createModel("gemini-3.1-flash-lite-preview", "Gemini 3.1 Flash Lite", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Gemini 3 Pro", createModel("gemini-3-pro-preview", "Gemini 3 Pro", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Gemini 3 Flash", createModel("gemini-3-flash-preview", "Gemini 3 Flash", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Gemini 2.5 Pro", createModel("gemini-2.5-pro", "Gemini 2.5 Pro", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Gemini 2.5 Flash", createModel("gemini-2.5-flash", "Gemini 2.5 Flash", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Gemini 2.5 Flash Lite", createModel("gemini-2.5-flash-lite", "Gemini 2.5 Flash Lite", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Qwen 3.5 Plus", createModel("qwen3.5-plus", "Qwen 3.5 Plus", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Qwen 3 Max", createModel("qwen3-max", "Qwen 3 Max", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Qwen Max", createModel("qwen-max", "Qwen Max", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Qwen Plus", createModel("qwen-plus", "Qwen Plus", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Qwen Turbo", createModel("qwen-turbo", "Qwen Turbo", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["DeepSeek V3.2", createModel("deepseek-v3.2", "DeepSeek V3.2", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["DeepSeek V3.1", createModel("deepseek-v3.1", "DeepSeek V3.1", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["DeepSeek R1", createModel("deepseek-r1", "DeepSeek R1", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["DeepSeek Chat", createModel("deepseek-chat", "DeepSeek Chat", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Doubao Pro 128K", createModel("doubao-pro-128k", "Doubao Pro 128K", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Doubao Pro 32K", createModel("doubao-pro-32k", "Doubao Pro 32K", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Doubao Lite 32K", createModel("doubao-lite-32k", "Doubao Lite 32K", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Doubao Seed 1.8", createModel("doubao-seed-1-8-251215", "Doubao Seed 1.8", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["MiniMax M2.5", createModel("MiniMax-M2.5", "MiniMax M2.5", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["MiniMax M2.5 Lightning", createModel("MiniMax-M2.5-lightning", "MiniMax M2.5 Lightning", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["MiniMax M2", createModel("MiniMax-M2", "MiniMax M2", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["MiniMax M1", createModel("MiniMax-M1", "MiniMax M1", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Grok 4.2", createModel("grok-4.2", "Grok 4.2", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Grok 4.1", createModel("grok-4.1", "Grok 4.1", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Grok 4", createModel("grok-4", "Grok 4", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Kimi K2.5", createModel("kimi-k2.5", "Kimi K2.5", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["Kimi K2", createModel("kimi-k2-250905", "Kimi K2", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GLM 5", createModel("glm-5", "GLM 5", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
  ["GLM 4.7", createModel("glm-4.7", "GLM 4.7", "TEXT_GEN", "CHAT", CHAT_ENDPOINT)],
];

const AUDIO_MODELS: Array<[string, ModelDef]> = [
  ["Suno", createModel("suno_music", "Suno", "AUDIO_GEN", "AUDIO", AUDIO_GENERATIONS_ENDPOINT)],
  ["Suno Lyrics", createModel("suno_lyrics", "Suno Lyrics", "AUDIO_GEN", "AUDIO", AUDIO_GENERATIONS_ENDPOINT)],
  ["Riffusion", createModel("riffusion-music", "Riffusion", "AUDIO_GEN", "AUDIO", AUDIO_GENERATIONS_ENDPOINT)],
  ["GPT-SoVITS", createModel("gpt-sovits", "GPT-SoVITS", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
  ["FishAudio", createModel("fish-audio-tts", "Fish Audio", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
  ["OpenAI TTS 1", createModel("tts-1", "OpenAI TTS 1", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
  ["OpenAI TTS 1 HD", createModel("tts-1-hd", "OpenAI TTS 1 HD", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
  ["GPT Audio", createModel("gpt-audio", "GPT Audio", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
  ["GPT Audio Mini", createModel("gpt-audio-mini", "GPT Audio Mini", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
  ["Kling Text Audio", createModel("kling-text-to-audio", "Kling Text Audio", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
  ["MiniMax Speech 2.6 Turbo", createModel("speech-2.6-turbo", "MiniMax Speech 2.6 Turbo", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
  ["MiniMax Speech 2.6 HD", createModel("speech-2.6-hd", "MiniMax Speech 2.6 HD", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
  ["MiniMax Speech 02 Turbo", createModel("speech-02-turbo", "MiniMax Speech 02 Turbo", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
  ["MiniMax Speech 02 HD", createModel("speech-02-hd", "MiniMax Speech 02 HD", "AUDIO_GEN", "AUDIO", AUDIO_SPEECH_ENDPOINT)],
];

const VIDEO_MODELS: Array<[string, ModelDef]> = [
  ["Sora 2", createModel("sora-2", "Sora 2", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Sora 2 Pro", createModel("sora-2-pro", "Sora 2 Pro", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Veo 3.1 Fast", createModel("veo3.1-fast", "Veo 3.1 Fast", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Veo 3.1", createModel("veo3.1", "Veo 3.1", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Veo 3.1 Pro", createModel("veo3.1-pro", "Veo 3.1 Pro", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Veo 3.1 4K", createModel("veo3.1-4k", "Veo 3.1 4K", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Veo 3", createModel("veo3", "Veo 3", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Veo 2", createModel("veo2", "Veo 2", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Veo 2 Pro", createModel("veo2-pro", "Veo 2 Pro", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["海螺2.0", createModel("MiniMax-Hailuo-02", "Hailuo 2.0", "VIDEO_GEN_MINIMAX", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["海螺2.3", createModel("MiniMax-Hailuo-2.3", "Hailuo 2.3", "VIDEO_GEN_MINIMAX", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["海螺2.3 Fast", createModel("MiniMax-Hailuo-2.3-Fast", "Hailuo 2.3 Fast", "VIDEO_GEN_MINIMAX", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling O1", createModel("kling-video-o1", "Kling O1", "KLING_OMNI", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling O1 Std", createModel("kling-video-o1", "Kling O1 Std", "KLING_OMNI", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling O1 Pro", createModel("kling-video-o1", "Kling O1 Pro", "KLING_OMNI", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["即梦 3.5", createModel("doubao-seedance-1-5-pro-251215", "即梦 3.5", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["即梦 1.0 Pro", createModel("doubao-seedance-1-0-pro-250528", "即梦 1.0 Pro", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["即梦 1.0 Pro Fast", createModel("doubao-seedance-1-0-pro-fast-251015", "即梦 1.0 Pro Fast", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["即梦 1.0 Lite T2V", createModel("doubao-seedance-1-0-lite-t2v-250428", "即梦 1.0 Lite T2V", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["即梦 1.0 Lite I2V", createModel("doubao-seedance-1-0-lite-i2v-250428", "即梦 1.0 Lite I2V", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling 2.5", createModel("kling-video-v2-5-turbo", "Kling 2.5", "KLING", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling 2.5 Std", createModel("kling-video-v2-5-turbo", "Kling 2.5 Std", "KLING", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling 2.5 Pro", createModel("kling-video-v2-5-turbo", "Kling 2.5 Pro", "KLING", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling 1.6", createModel("kling-video-v1-6", "Kling 1.6", "KLING", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling 1.5", createModel("kling-video-v1-5", "Kling 1.5", "KLING", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling 1.0", createModel("kling-video-v1", "Kling 1.0", "KLING", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling 3", createModel("kling-video-v3", "Kling 3", "KLING", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Kling 3 Omni", createModel("kling-video-v3-omni", "Kling 3 Omni", "KLING", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Wan2.6", createModel("wan2.6-i2v", "Qwen Wan 2.6", "VIDEO_GEN_STD", "VIDEO", ALIBAILIAN_VIDEO_ENDPOINT, ALIBAILIAN_VIDEO_QUERY_ENDPOINT)],
  ["Wan2.6 T2V", createModel("wan2.6-t2v", "Qwen Wan 2.6 T2V", "VIDEO_GEN_STD", "VIDEO", ALIBAILIAN_VIDEO_ENDPOINT, ALIBAILIAN_VIDEO_QUERY_ENDPOINT)],
  ["Wan2.6 R2V", createModel("wan2.6-r2v", "Qwen Wan 2.6 R2V", "VIDEO_GEN_STD", "VIDEO", ALIBAILIAN_VIDEO_ENDPOINT, ALIBAILIAN_VIDEO_QUERY_ENDPOINT)],
  ["Wan2.5", createModel("wan2.5-i2v-preview", "Qwen Wan 2.5", "VIDEO_GEN_STD", "VIDEO", ALIBAILIAN_VIDEO_ENDPOINT, ALIBAILIAN_VIDEO_QUERY_ENDPOINT)],
  ["Wan2.5 T2V", createModel("wan2.5-t2v-preview", "Qwen Wan 2.5 T2V", "VIDEO_GEN_STD", "VIDEO", ALIBAILIAN_VIDEO_ENDPOINT, ALIBAILIAN_VIDEO_QUERY_ENDPOINT)],
  ["Wan2.2 T2V Plus", createModel("wan2.2-t2v-plus", "Qwen Wan 2.2 T2V Plus", "VIDEO_GEN_STD", "VIDEO", ALIBAILIAN_VIDEO_ENDPOINT, ALIBAILIAN_VIDEO_QUERY_ENDPOINT)],
  ["Wan2.2 I2V Plus", createModel("wan2.2-i2v-plus", "Qwen Wan 2.2 I2V Plus", "VIDEO_GEN_STD", "VIDEO", ALIBAILIAN_VIDEO_ENDPOINT, ALIBAILIAN_VIDEO_QUERY_ENDPOINT)],
  ["Wan2.2 I2V Flash", createModel("wan2.2-i2v-flash", "Qwen Wan 2.2 I2V Flash", "VIDEO_GEN_STD", "VIDEO", ALIBAILIAN_VIDEO_ENDPOINT, ALIBAILIAN_VIDEO_QUERY_ENDPOINT)],
  ["Grok video 3", createModel("grok-video-3", "Grok Video", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Runway", createModel("runwayml-gen4_turbo", "Runway", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Runway Gen3 Turbo", createModel("runwayml-gen3a_turbo", "Runway Gen3 Turbo", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Pika", createModel("pika-generate", "Pika", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Pixverse", createModel("pixverse-video", "Pixverse", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Higgsfield", createModel("higgsfield-standard", "Higgsfield", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Higgsfield Turbo", createModel("higgsfield-turbo", "Higgsfield Turbo", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Higgsfield Lite", createModel("higgsfield-lite", "Higgsfield Lite", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Vidu", createModel("vidu/q1/text-to-video", "Vidu", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Vidu Q1", createModel("vidu/q1/text-to-video", "Vidu Q1", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Luma", createModel("luma_video_api", "Luma", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
  ["Viggle", createModel("viggle-create", "Viggle", "VIDEO_GEN_STD", "VIDEO", VIDEO_ENDPOINT, VIDEO_QUERY_ENDPOINT)],
];

const BASE_MODEL_REGISTRY: Record<string, ModelDef> = Object.fromEntries([
  ...IMAGE_MODELS,
  ...CHAT_MODELS,
  ...AUDIO_MODELS,
  ...VIDEO_MODELS,
]);

export const MODEL_REGISTRY: Record<string, ModelDef> = {
  ...BASE_MODEL_REGISTRY,
  ...customModels,
};

deletedModels.forEach((key) => {
  delete MODEL_REGISTRY[key];
});

const getStorageKey = (modelName: string) => `API_CONFIG_MODEL_${modelName}`;

const GLOBAL_BASE_URL_KEY = "GLOBAL_BASE_URL";
const GLOBAL_API_KEY_KEY = "GLOBAL_API_KEY";

const getGlobalConfig = (): { baseUrl: string; key: string } => {
  if (typeof window === "undefined") {
    return { baseUrl: "", key: "" };
  }
  return {
    baseUrl: localStorage.getItem(GLOBAL_BASE_URL_KEY) || "",
    key: localStorage.getItem(GLOBAL_API_KEY_KEY) || "",
  };
};

export const getModelConfig = (modelName: string): ModelConfig => {
  const def = MODEL_REGISTRY[modelName];
  const globalConfig = getGlobalConfig();

  if (!def) {
    return {
      baseUrl: globalConfig.baseUrl || EnvConfig.DEFAULT_BASE_URL,
      key: globalConfig.key,
      modelId: "",
      endpoint: CHAT_ENDPOINT,
    };
  }

  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(getStorageKey(modelName));
    if (stored) {
      const parsed = JSON.parse(stored);

      let endpoint = parsed.endpoint;
      let queryEndpoint = parsed.queryEndpoint;
      let downloadEndpoint = parsed.downloadEndpoint;

      if (endpoint === CHAT_ENDPOINT && def.type === "VIDEO_GEN_STD") {
        endpoint = def.defaultEndpoint;
        queryEndpoint = def.defaultQueryEndpoint || "";
        downloadEndpoint = def.defaultDownloadEndpoint || "";

        saveModelConfig(modelName, {
          ...parsed,
          endpoint,
          queryEndpoint,
          downloadEndpoint,
        });
      }

      return {
        baseUrl:
          parsed.baseUrl || globalConfig.baseUrl || EnvConfig.DEFAULT_BASE_URL,
        key: parsed.key || globalConfig.key || "",
        modelId: parsed.modelId || def.id,
        endpoint: endpoint || def.defaultEndpoint,
        queryEndpoint: queryEndpoint || def.defaultQueryEndpoint || "",
        downloadEndpoint: downloadEndpoint || def.defaultDownloadEndpoint || "",
      };
    }
  }

  return {
    baseUrl: globalConfig.baseUrl || EnvConfig.DEFAULT_BASE_URL,
    key: globalConfig.key || "",
    modelId: def.id,
    endpoint: def.defaultEndpoint,
    queryEndpoint: def.defaultQueryEndpoint || "",
    downloadEndpoint: def.defaultDownloadEndpoint || "",
  };
};

export const saveModelConfig = (modelName: string, config: ModelConfig) => {
  localStorage.setItem(getStorageKey(modelName), JSON.stringify(config));
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("modelConfigUpdated", { detail: { modelName } }),
    );
  }
};

export const registerCustomModel = (key: string, def: ModelDef) => {
  MODEL_REGISTRY[key] = def;
  const current = loadCustomModels();
  current[key] = def;
  localStorage.setItem(CUSTOM_MODELS_KEY, JSON.stringify(current));
  unhideModel(key);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("modelRegistryUpdated"));
  }
};

export const deleteModel = (key: string): boolean => {
  if (!MODEL_REGISTRY[key]) return false;

  delete MODEL_REGISTRY[key];

  const currentCustomModels = loadCustomModels();
  if (currentCustomModels[key]) {
    delete currentCustomModels[key];
    localStorage.setItem(CUSTOM_MODELS_KEY, JSON.stringify(currentCustomModels));
  }

  const deleted = loadDeletedModels();
  deleted.add(key);
  localStorage.setItem(DELETED_MODELS_KEY, JSON.stringify([...deleted]));
  deletedModels.add(key);

  localStorage.removeItem(getStorageKey(key));

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("modelRegistryUpdated"));
  }
  return true;
};

export const isCustomModel = (key: string): boolean => {
  const currentCustomModels = loadCustomModels();
  return !!currentCustomModels[key];
};

export const getVisibleModels = (): string[] => {
  return Object.keys(MODEL_REGISTRY);
};

const unhideModel = (key: string) => {
  if (typeof window === "undefined") return;
  const deleted = loadDeletedModels();
  if (!deleted.has(key)) return;
  deleted.delete(key);
  localStorage.setItem(DELETED_MODELS_KEY, JSON.stringify([...deleted]));
  deletedModels.delete(key);
};