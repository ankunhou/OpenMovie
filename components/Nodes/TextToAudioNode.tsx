import React, { useState, useEffect, useCallback } from "react";
import { NodeData } from "../../types";
import { Icons } from "../Icons";
import {
  getModelConfig,
  MODEL_REGISTRY,
  getVisibleModels,
} from "../../services/geminiService";
import {
  LocalEditableTitle,
  LocalCustomDropdown,
  safeDownload,
} from "./Shared/LocalNodeComponents";

interface TextToAudioNodeProps {
  data: NodeData;
  updateData: (id: string, updates: Partial<NodeData>) => void;
  onGenerate: (id: string) => void;
  selected?: boolean;
  showControls?: boolean;
  isDark?: boolean;
  isSelecting?: boolean;
}

export const TextToAudioNode: React.FC<TextToAudioNodeProps> = ({
  data,
  updateData,
  onGenerate,
  selected,
  showControls,
  isDark = true,
  isSelecting,
}) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isConfigured, setIsConfigured] = useState(true);
  const [audioModels, setAudioModels] = useState<string[]>([]);

  const isSelectedAndStable = selected && !isSelecting;

  const checkConfig = useCallback(() => {
    const mName = data.model || "Suno";
    const cfg = getModelConfig(mName);
    setIsConfigured(!!cfg.key);
  }, [data.model]);

  const updateModels = useCallback(() => {
    const visibleModels = getVisibleModels();
    const models = visibleModels.filter(
      (k) => MODEL_REGISTRY[k]?.category === "AUDIO",
    );
    setAudioModels(models);
  }, []);

  useEffect(() => {
    checkConfig();
    updateModels();
    window.addEventListener("modelConfigUpdated", checkConfig);
    window.addEventListener("modelRegistryUpdated", updateModels);
    return () => {
      window.removeEventListener("modelConfigUpdated", checkConfig);
      window.removeEventListener("modelRegistryUpdated", updateModels);
    };
  }, [checkConfig, updateModels]);

  const containerBg = isDark ? "bg-[#1a1a1a]" : "bg-white";
  const containerBorder = selected
    ? "border-emerald-500 ring-2 ring-emerald-500/30"
    : isDark
      ? "border-zinc-700/50"
      : "border-gray-200";
  const controlPanelBg = isDark
    ? "bg-[#1a1a1a]/95 backdrop-blur-xl border-zinc-700/50"
    : "bg-white/95 backdrop-blur-xl border-gray-200 shadow-xl";
  const inputBg = isDark
    ? "bg-zinc-800/80 hover:bg-zinc-800 border-zinc-700 focus:border-emerald-500 text-white placeholder-zinc-500"
    : "bg-gray-50 hover:bg-white border-gray-200 focus:border-emerald-500 text-gray-900 placeholder-gray-400";
  const emptyStateIconColor = isDark
    ? "bg-zinc-800/50 text-zinc-500"
    : "bg-gray-100 text-gray-400";
  const emptyStateTextColor = isDark ? "text-zinc-500" : "text-gray-400";
  const hasResult = !!data.audioSrc && !data.isLoading;

  return (
    <>
      <div
        className={`w-full h-full relative rounded-2xl border ${containerBorder} ${containerBg} overflow-hidden shadow-xl group transition-all duration-200`}
      >
        {hasResult ? (
          <>
            <div className="absolute top-3 left-3 z-10">
              <LocalEditableTitle
                title={data.title}
                onUpdate={(t) => updateData(data.id, { title: t })}
                isDark={true}
              />
            </div>
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-6">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center ${isDark ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-600"}`}
              >
                <Icons.Music size={28} />
              </div>
              <audio controls className="w-full max-w-[260px]" src={data.audioSrc} />
              <div className="flex items-center gap-2">
                <button
                  title="下载音频"
                  className="h-9 px-3 rounded-lg bg-black/40 hover:bg-black/60 backdrop-blur-md text-white/80 hover:text-white flex items-center justify-center gap-2 transition-all"
                  onClick={(e) => {
                    e.stopPropagation();
                    safeDownload(data.audioSrc || "");
                  }}
                >
                  <Icons.Download size={14} />
                  下载
                </button>
              </div>
            </div>
          </>
        ) : (
          <div
            className={`w-full h-full flex flex-col items-center justify-center ${emptyStateTextColor}`}
          >
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${emptyStateIconColor}`}
            >
              <Icons.Music size={28} className="opacity-60" />
            </div>
            <span className="text-sm font-medium opacity-60">音频生成</span>
            <span className="text-xs opacity-40 mt-1">选中节点开始创作</span>
          </div>
        )}

        {data.isLoading && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <Icons.Loader2
              size={32}
              className="text-emerald-500 animate-spin mb-3"
            />
            <span className="text-white/80 text-sm font-medium">生成中...</span>
          </div>
        )}
      </div>

      {isSelectedAndStable && showControls && (
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 min-w-[520px] pt-4 z-[70] pointer-events-auto"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div
            className={`${controlPanelBg} rounded-2xl p-4 flex flex-col gap-3 border`}
          >
            <textarea
              className={`w-full border rounded-xl px-4 py-3 text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 min-h-[96px] no-scrollbar transition-all ${inputBg}`}
              placeholder="输入你想生成的音频内容、歌词或语音文本..."
              value={data.prompt || ""}
              onChange={(e) => updateData(data.id, { prompt: e.target.value })}
              onWheel={(e) => e.stopPropagation()}
            />

            <div className="flex items-center gap-2">
              <LocalCustomDropdown
                options={audioModels}
                value={data.model || "Suno"}
                onChange={(v: string) => updateData(data.id, { model: v })}
                isOpen={activeDropdown === "model"}
                onToggle={() =>
                  setActiveDropdown(activeDropdown === "model" ? null : "model")
                }
                onClose={() => setActiveDropdown(null)}
                icon={Icons.Music}
                width="w-[220px]"
                align="left"
                isDark={isDark}
              />

              <button
                onClick={() => onGenerate(data.id)}
                disabled={!isConfigured || !data.prompt?.trim() || data.isLoading}
                className="ml-auto h-9 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-700 disabled:text-zinc-400 text-white text-sm font-medium flex items-center gap-2 transition-all"
              >
                {data.isLoading ? (
                  <Icons.Loader2 className="animate-spin" size={14} />
                ) : (
                  <Icons.Sparkles size={14} />
                )}
                生成音频
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
