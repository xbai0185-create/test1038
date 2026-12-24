import React, { useState } from 'react';
import { GameSettings, Language } from '../types/game';

interface SettingsModalProps {
  settings: GameSettings;
  onUpdate: (next: GameSettings) => void;
  onResetAllProgress: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onUpdate,
  onResetAllProgress,
  onClose,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const isZh = settings.language === 'zh';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isZh ? '游戏设置' : 'Game Settings'}
    >
      <div className="w-full max-w-md rounded-2xl border border-[#d4a34b]/40 bg-[#1b1116] p-6 flex flex-col gap-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h2 className="font-display text-2xl font-bold text-[#f2e8d5]">
            {isZh ? '系统设置' : 'Settings'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded bg-[#25171e] text-xs text-[#f2e8d5] cursor-pointer"
          >
            {isZh ? '关闭' : 'Close'}
          </button>
        </div>

        <div className="space-y-4 text-sm">
          <div>
            <span className="text-xs text-[#b5a399] block mb-1.5">
              {isZh ? '界面语言 / Language' : 'Language / 界面语言'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(['en', 'zh'] as Language[]).map((l) => {
                const active = settings.language === l;
                return (
                  <button
                    key={l}
                    type="button"
                    onClick={() => onUpdate({ ...settings, language: l })}
                    className={`py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#d4a34b] text-[#120b0e] border-[#d4a34b]'
                        : 'bg-[#120b0e] text-[#f2e8d5] border-white/15 hover:border-[#d4a34b]/50'
                    }`}
                  >
                    {l === 'en' ? 'English' : '简体中文'}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="block">
            <div className="flex justify-between text-xs text-[#b5a399] mb-1">
              <span>{isZh ? '背景氛围音量' : 'Music / Ambiance Volume'}</span>
              <span className="font-mono-num text-[#f2e8d5]">
                {Math.round(settings.musicVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.musicVolume}
              onChange={(e) => onUpdate({ ...settings, musicVolume: Number(e.target.value) })}
              className="w-full accent-[#d4a34b] cursor-pointer"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-xs text-[#b5a399] mb-1">
              <span>{isZh ? '音效音量' : 'Sound Effects Volume'}</span>
              <span className="font-mono-num text-[#f2e8d5]">
                {Math.round(settings.sfxVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.sfxVolume}
              onChange={(e) => onUpdate({ ...settings, sfxVolume: Number(e.target.value) })}
              className="w-full accent-[#d4a34b] cursor-pointer"
            />
          </label>

          <label className="block">
            <span className="text-xs text-[#b5a399] block mb-1">
              {isZh ? '对话显示速度' : 'Dialogue Text Speed'}
            </span>
            <select
              value={settings.textSpeed}
              onChange={(e) =>
                onUpdate({ ...settings, textSpeed: e.target.value as GameSettings['textSpeed'] })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#120b0e] border border-white/15 text-xs text-[#f2e8d5]"
            >
              <option value="slow">{isZh ? '慢速' : 'Slow'}</option>
              <option value="normal">{isZh ? '标准' : 'Normal'}</option>
              <option value="instant">{isZh ? '瞬间显示' : 'Instant'}</option>
            </select>
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-xs text-[#f2e8d5]">
              {isZh ? '启用柜台与交易动画' : 'Enable Counter & Deal Animations'}
            </span>
            <input
              type="checkbox"
              checked={settings.animationsEnabled}
              onChange={(e) => onUpdate({ ...settings, animationsEnabled: e.target.checked })}
              className="w-4 h-4 accent-[#d4a34b] cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="text-xs text-[#f2e8d5] block">
                {isZh ? '主播演出模式' : 'Streamer Mode'}
              </span>
              <span className="text-[11px] text-[#b5a399]">
                {isZh
                  ? '瞬间文字、更快过场与醒目奇遇横幅'
                  : 'Instant text, faster transitions, and bold event banners'}
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.streamerMode}
              onChange={(e) => onUpdate({ ...settings, streamerMode: e.target.checked })}
              className="w-4 h-4 accent-[#d4a34b] cursor-pointer"
            />
          </label>
        </div>

        <div className="pt-3 border-t border-white/10">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full py-2 rounded-lg bg-[#2e1316] hover:bg-[#3f191d] text-[#fca5a5] text-xs font-semibold cursor-pointer"
            >
              {isZh ? '清空所有存档与进度' : 'Reset All Saved Data & Progress'}
            </button>
          ) : (
            <div className="rounded-lg bg-[#2e1316] p-3 text-center space-y-2">
              <div className="text-xs text-[#fecaca]">
                {isZh
                  ? '确定永久抹除当前进度、图鉴与灵魂印记吗？'
                  : 'Erase current run, encyclopedia, and Soul Marks permanently?'}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetAllProgress();
                    setConfirmReset(false);
                  }}
                  className="flex-1 py-2 rounded bg-[#b83336] text-white text-xs font-bold cursor-pointer"
                >
                  {isZh ? '确认重置' : 'Confirm Reset'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 py-2 rounded bg-[#25171e] text-[#f2e8d5] text-xs cursor-pointer"
                >
                  {isZh ? '取消' : 'Cancel'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

