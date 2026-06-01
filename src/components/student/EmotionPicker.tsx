"use client";

import { useState } from "react";

const emotions = [
  { icon: "😊", label: "좋아요" },
  { icon: "😐", label: "보통이에요" },
  { icon: "😟", label: "걱정돼요" },
  { icon: "😡", label: "화나요" }
];

export function EmotionPicker() {
  const [selected, setSelected] = useState("좋아요");

  return (
    <div>
      <h3 className="text-xl font-bold text-navy">오늘 기분</h3>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {emotions.map((emotion) => {
          const isSelected = selected === emotion.label;

          return (
            <button
              key={emotion.label}
              type="button"
              aria-label={`${emotion.label} 기분 선택`}
              aria-pressed={isSelected}
              onClick={() => setSelected(emotion.label)}
              className={`focus-ring min-h-28 rounded-2xl px-3 py-4 text-center transition ${
                isSelected
                  ? "bg-pointBlue text-white shadow-lg shadow-blue-500/25"
                  : "bg-skySoft text-navy hover:bg-skyWash"
              }`}
            >
              <span className="block text-4xl" aria-hidden="true">
                {emotion.icon}
              </span>
              <span className="mt-2 block text-base font-black">{emotion.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
