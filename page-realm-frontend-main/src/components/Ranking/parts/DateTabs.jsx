import React from "react";

/**
 * 受控元件：value = 'day' | 'week' | 'month'
 * 外觀完全沿用你原本的 class（按需補上），我只加了 role/aria 與 bg-inherit。
 */
export default function DateTabs({ value = "day", onChange, className = "" }) {
  const tabs = [
    { key: "day",   label: "日" },
    { key: "week",  label: "週" },
    { key: "month", label: "月" },
  ];

  return (
    <div
      role="tablist"
      aria-label="日期排行"
      className={`flex items-center gap-2 bg-inherit ${className}`}
      data-name="DateTabs"
    >
      {tabs.map(t => {
        const selected = value === t.key;
        return (
          <button
            key={t.key}
            role="tab"
            aria-selected={selected}
            aria-controls={`tabpanel-${t.key}`}
            type="button"
            onClick={() => onChange && onChange(t.key)}
            className={`px-3 py-1 rounded-md bg-inherit ${selected ? "font-semibold" : ""}`}
            data-name={`DateTab-${t.key}`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
