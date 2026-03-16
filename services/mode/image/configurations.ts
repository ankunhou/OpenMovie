import type { ImageModelRules, ModelConfig } from "../types";
import { generateBananaChatImage, generateBananaEdit } from "./banana";
import { generateStandardImage, generateMjModal } from "./flux";
import { calculateImageSize } from "./rules";

const BASE_RATIOS = ["1:1", "3:4", "4:3", "9:16", "16:9"];
const EXTENDED_RATIOS = ["1:1", "3:4", "4:3", "9:16", "16:9", "21:9", "9:21"];

export const BananaProHandler = {
  rules: { resolutions: ["1k", "2k", "4k"], ratios: BASE_RATIOS },
  generate: async (cfg: ModelConfig, prompt: string, params: any) => {
    const size = calculateImageSize(
      params.aspectRatio,
      params.resolution,
      "BananaPro",
    );
    return await generateBananaChatImage(
      cfg,
      prompt,
      params.aspectRatio,
      params.resolution,
      size,
      params.inputImages,
    );
  },
};

export const BananaProEditHandler = {
  rules: {
    resolutions: ["1k", "2k", "4k"],
    ratios: EXTENDED_RATIOS,
    supportsEdit: true,
  },
  generate: async (cfg: ModelConfig, prompt: string, params: any) => {
    return await generateBananaEdit(
      cfg,
      prompt,
      params.aspectRatio,
      params.resolution,
      params.inputImages,
    );
  },
};

export const BananaHandler = {
  rules: { resolutions: ["1k"], ratios: BASE_RATIOS },
  generate: async (cfg: ModelConfig, prompt: string, params: any) => {
    const size = calculateImageSize(params.aspectRatio, "1k", "Banana");
    return await generateBananaChatImage(
      cfg,
      prompt,
      params.aspectRatio,
      "1k",
      size,
      params.inputImages,
    );
  },
};

export const Flux2Handler = {
  rules: { resolutions: ["1k", "2k"], ratios: BASE_RATIOS },
  generate: async (cfg: ModelConfig, prompt: string, params: any) => {
    const size = calculateImageSize(
      params.aspectRatio,
      params.resolution,
      "Flux2",
    );
    return await generateStandardImage(
      cfg,
      { id: cfg.modelId || "flux-kontext-pro", name: "Flux", type: "IMAGE_GEN" } as any,
      prompt,
      params.aspectRatio,
      params.resolution,
      size,
      params.inputImages,
      params.count,
      params.promptOptimize,
    );
  },
};

export const Jimeng45Handler = {
  rules: { resolutions: ["1k", "2k", "4k"], ratios: BASE_RATIOS },
  generate: async (cfg: ModelConfig, prompt: string, params: any) => {
    const size = calculateImageSize(
      params.aspectRatio,
      params.resolution,
      "即梦4.5",
    );
    return await generateStandardImage(
      cfg,
      {
        id: cfg.modelId || "doubao-seedream-4-5-251128",
        name: "Doubao",
        type: "IMAGE_GEN",
      } as any,
      prompt,
      params.aspectRatio,
      params.resolution,
      size,
      params.inputImages,
      params.count,
      params.promptOptimize,
    );
  },
};

export const Jimeng4Handler = {
  rules: { resolutions: ["1k"], ratios: BASE_RATIOS },
  generate: async (cfg: ModelConfig, prompt: string, params: any) => {
    const size = calculateImageSize(params.aspectRatio, "1k", "即梦 4");
    return await generateStandardImage(
      cfg,
      {
        id: cfg.modelId || "doubao-seedream-4-0-250828",
        name: "Doubao",
        type: "IMAGE_GEN",
      } as any,
      prompt,
      params.aspectRatio,
      "1k",
      size,
      params.inputImages,
      params.count,
      params.promptOptimize,
    );
  },
};

export const MJHandler = {
  rules: { resolutions: ["1k"], ratios: BASE_RATIOS },
  generate: async (cfg: ModelConfig, prompt: string, params: any) => {
    return await generateMjModal(cfg, prompt, params.aspectRatio);
  },
};

export const ZimageHandler = {
  rules: { resolutions: ["1k"], ratios: BASE_RATIOS },
  generate: async (cfg: ModelConfig, prompt: string, params: any) => {
    const size = calculateImageSize(params.aspectRatio, "1k", "Zimage");
    return await generateStandardImage(
      cfg,
      { id: cfg.modelId || "z-image-turbo", name: "Zimage", type: "IMAGE_GEN" } as any,
      prompt,
      params.aspectRatio,
      "1k",
      size,
      params.inputImages,
      params.count,
      params.promptOptimize,
    );
  },
};

export const QwenEditHandler = {
  rules: { resolutions: ["1k"], ratios: BASE_RATIOS },
  generate: async (cfg: ModelConfig, prompt: string, params: any) => {
    const size = calculateImageSize(params.aspectRatio, "1k", "Qwen");
    return await generateStandardImage(
      cfg,
      { id: cfg.modelId || "qwen-image-edit", name: "Qwen", type: "IMAGE_GEN" } as any,
      prompt,
      params.aspectRatio,
      "1k",
      size,
      params.inputImages,
      params.count,
      params.promptOptimize,
    );
  },
};

const fluxFamilyModels = [
  "Flux2",
  "Flux Kontext Max",
  "Flux 2 Max",
  "Flux 2 Flex",
  "Flux Dev",
  "Flux Pro",
  "Flux Pro Max",
  "GPT Image 1",
  "GPT Image 1.5",
  "GPT Image 1 Mini",
  "GPT 4o Image",
  "GPT 4o Image VIP",
  "Sora Image",
  "Sora Image VIP",
  "Qwen Image",
  "Qwen Image Max",
  "Ideogram",
  "Recraft",
  "KlingImage",
  "Kling Image V2",
  "Kling Image V2.1",
  "Grok 4.1 Image",
  "Grok 4.2 Image",
  "Stable Diffusion",
];

const qwenEditFamilyModels = ["Qwenedit", "Qwen Image Edit Max", "即梦 Edit 3"];

export const IMAGE_HANDLERS: Record<string, any> = {
  BananaPro: BananaProHandler,
  "Banana Pro Edit": BananaProEditHandler,
  Banana: BananaHandler,
  "即梦 4.5": Jimeng45Handler,
  "即梦 4": Jimeng4Handler,
  "即梦 3": Jimeng4Handler,
  MJ: MJHandler,
  Zimage: ZimageHandler,
  ...Object.fromEntries(fluxFamilyModels.map((name) => [name, Flux2Handler])),
  ...Object.fromEntries(qwenEditFamilyModels.map((name) => [name, QwenEditHandler])),
};