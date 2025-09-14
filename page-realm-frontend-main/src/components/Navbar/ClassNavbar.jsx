import ClassBtn from "./ClassBtn";

/**
 * props:
 * - items: [{ key, label, mode, code?, tagName? }, ...]
 * - activeKey: string
 * - onChange: (key) => void
 */
export default function ClassNavbar({ items = [], activeKey, onChange }) {
  return (
    <div className="relative shrink-0 w-full" data-name="ClassNavbar">
      <div className="flex flex-row items-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex items-center justify-between px-40 py-0 relative w-full">
          {items.map((it) => (
            <ClassBtn
              key={it.key}
              label={it.label}
              active={activeKey === it.key}
              onClick={() => onChange?.(it.key)}
            />
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c8cbd4] border-solid inset-0 pointer-events-none" />
    </div>
  );
}
