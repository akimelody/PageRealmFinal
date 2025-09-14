export default function ClassBtn({ label, active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-[#fffdfb] box-border content-stretch flex items-center justify-center overflow-clip px-3 py-5 relative shrink-0"
      data-name="ClassBtn"
      aria-pressed={active ? "true" : "false"}
    >
      <div
        className={[
          "flex flex-col font-['Inter:Semi_Bold','Noto_Sans_JP:Bold',sans-serif] font-semibold justify-center not-italic relative shrink-0 text-[24px] text-center text-nowrap tracking-[-0.6px]",
          active ? "text-[#c86b42]" : "text-[#4b2e2a]"
        ].join(" ")}
      >
        <h2 className="block leading-[1.1] whitespace-pre">{label}</h2>
      </div>
    </button>
  );
}
