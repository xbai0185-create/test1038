import React from 'react';
import { localizeEventChoice, localizeEventInstance, tEventCategory } from '../i18n';
import { ActiveRandomEvent, EventChoice, Language } from '../types/game';

interface RandomEventModalProps {
  lang: Language;
  event: ActiveRandomEvent;
  coins: number;
  onChoose: (choice: EventChoice) => void;
  onContinue: () => void;
}

export const RandomEventModal: React.FC<RandomEventModalProps> = ({
  lang,
  event,
  coins,
  onChoose,
  onContinue,
}) => {
  const zh = lang === 'zh';
  const locEvent = localizeEventInstance(event, lang);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={locEvent.title}
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#d4a34b]/45 bg-[#1b1116] p-6 flex flex-col gap-5 shadow-2xl">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
            {tEventCategory(event.category, lang)} {zh ? '事件' : 'Event'}
            {event.rarity === 'streamer'
              ? zh
                ? ' · 罕见奇遇'
                : ' · Rare Encounter'
              : ''}
          </div>
          <h3 className="font-display text-2xl font-bold text-[#f2e8d5] mt-1">{locEvent.title}</h3>
          <p className="text-sm text-[#b5a399] mt-2 leading-relaxed">{locEvent.description}</p>
        </div>

        {locEvent.resolvedText ? (
          <div className="flex flex-col gap-4">
            <div className="rounded-lg bg-[#120b0e] border border-[#d4a34b]/30 p-4 text-sm text-[#f2e8d5]">
              {locEvent.resolvedText}
            </div>
            <button
              type="button"
              onClick={onContinue}
              className="w-full py-3 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] text-[#120b0e] font-bold text-sm cursor-pointer"
            >
              {zh ? '进入每夜财务结算' : 'Proceed to Nightly Ledger'}
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {event.choices.map((c) => {
              const locChoice = localizeEventChoice(event.eventId, c, lang);
              const cannotAfford = Boolean(c.coinDelta && c.coinDelta < 0 && coins < Math.abs(c.coinDelta));
              return (
                <button
                  key={c.id}
                  type="button"
                  disabled={cannotAfford}
                  onClick={() => onChoose(c)}
                  className="text-left rounded-lg border border-white/15 bg-[#25171e] hover:bg-[#33212a] hover:border-[#d4a34b]/50 disabled:opacity-45 p-3.5 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <div className="text-sm font-bold text-[#f2e8d5]">{locChoice.label}</div>
                  <div className="text-xs text-[#b5a399] mt-0.5">{locChoice.description}</div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
