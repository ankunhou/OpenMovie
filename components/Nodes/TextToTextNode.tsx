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
} from "./Shared/LocalNodeComponents";

interface TextToTextNodeProps {
  data: NodeData;
  updateData: (id: string, updates: Partial<NodeData>) => void;
  onGenerate: (id: string) => void;
  selected?: boolean;
  showControls?: boolean;
  isDark?: boolean;
  isSelecting?: boolean;
}

export const TextToTextNode: React.FC<TextToTextNodeProps> = ({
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
  const [textModels, setTextModels] = useState<string[]>([]);

  const isSelectedAndStable = selected && !isSelecting;

  const checkConfig = useCallback(() => {
    const mName = data.model || "GPT 4.1";
    const cfg = getModelConfig(mName);
    setIsConfigured(!!cfg.key);
  }, [data.model]);

  const updateModels = useCallback(() => {
    const visibleModels = getVisibleModels();
    const models = visibleModels.filter(
      (k) => MODEL_REGISTRY[k]?.category === "CHAT",
    );
    setTextModels(models);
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
    ? "border-amber-500 ring-2 ring-amber-500/30"
    : isDark
      ? "border-zinc-700/50"
      : "border-gray-200";
  const controlPanelBg = isDark
    ? "bg-[#1a1a1a]/95 backdrop-blur-xl border-zinc-700/50"
    : "bg-white/95 backdrop-blur-xl border-gray-200 shadow-xl";
  const inputBg = isDark
    ? "bg-zinc-800/80 hover:bg-zinc-800 border-zinc-700 focus:border-amber-500 text-white placeholder-zinc-500"
    : "bg-gray-50 hover:bg-white border-gray-200 focus:border-amber-500 text-gray-900 placeholder-gray-400";
  const emptyStateIconColor = isDark
    ? "bg-zinc-800/50 text-zinc-500"
    : "bg-gray-100 text-gray-400";
  const emptyStateTextColor = isDark ? "text-zinc-500" : "text-gray-400";
  const hasResult = !!data.textContent && !data.isLoading;

  return (
    <>
      <div
        className={`w-full h-full relative rounded-2xl border ${containerBorder} ${containerBg} overflow-hidden shadow-xl group transition-all duration-200`}
      >
        {hasResult ? (
          <>
            <div className="absolute inset-0 p-4 overflow-auto no-scrollbar">
              <div className="absolute top-3 left-3 z-10">
                <LocalEditableTitle
                  title={data.title}
                  onUpdate={(t) => updateData(data.id, { title: t })}
                  isDark={true}
                />
              </div>
              <div className="pt-12 h-full text-sm leading-6 whitespace-pre-wrap text-white/90">
                {data.textContent}
              </div>
            </div>
            <div className="absolute top-3 right-3 flex items-center gap-1.5 pointer-events-auto z-10">
              <button
                title="复制文本"
                className="w-8 h-8 rounded-lg bg-black/40 hover:bg-black/60 backdrop-blur-md text-white/80 hover:text-white flex items-center justify-center transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  navigator.clipboard.writeText(data.textContent || "");
                }}
              >
                <Icons.Copy size={16} />
              </button>
            </div>
          </>
        ) : (
          <div
            className={`w-full h-full flex flex-col items-center justify-center ${emptyStateTextColor}`}
          >
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${emptyStateIconColor}`}
            >
              <Icons.FileText size={28} className="opacity-60" />
            </div>
            <span className="text-sm font-medium opacity-60">文本生成</span>
            <span className="text-xs opacity-40 mt-1">选中节点开始创作</span>
          </div>
        )}

        {data.isLoading && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <Icons.Loader2
              size={32}
              className="text-amber-500 animate-spin mb-3"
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
              className={`w-full border rounded-xl px-4 py-3 text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-amber-500/20 min-h-[96px] no-scrollbar transition-all ${inputBg}`}
              placeholder="输入你想生成或改写的文本..."
              value={data.prompt || ""}
              onChange={(e) => updateData(data.id, { prompt: e.target.value })}
              onWheel={(e) => e.stopPropagation()}
            />

            <div className="flex items-center gap-2">
              <LocalCustomDropdown
                options={textModels}
                value={data.model || "GPT 4.1"}
                onChange={(v: string) => updateData(data.id, { model: v })}
                isOpen={activeDropdown === "model"}
                onToggle={() =>
                  setActiveDropdown(activeDropdown === "model" ? null : "model")
                }
                onClose={() => setActiveDropdown(null)}
                icon={Icons.Cpu}
                width="w-[220px]"
                align="left"
                isDark={isDark}
              />

              <button
                onClick={() => onGenerate(data.id)}
                disabled={!isConfigured || !data.prompt?.trim() || data.isLoading}
                className="ml-auto h-9 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:bg-zinc-700 disabled:text-zinc-400 text-white text-sm font-medium flex items-center gap-2 transition-all"
              >
                {data.isLoading ? (
                  <Icons.Loader2 className="animate-spin" size={14} />
                ) : (
                  <Icons.Sparkles size={14} />
                )}
                生成文本
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
