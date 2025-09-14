// src/components/Header/Searchbar/SearchBtn.jsx
export default function SearchBtn({ type = "submit" }) {
  return (
    <button
      type={type}
      className="box-border content-stretch cursor-pointer flex h-full items-center justify-start overflow-clip px-5 py-[3px] relative shrink-0"
      data-name="SearchBtn"
      aria-label="執行搜尋"
    >
      <div className="relative shrink-0 size-[22px]" data-name="SearchIcon">
        <div className="absolute inset-[-4.545%]">
          <img
            src="/images/SearchIcon.svg"
            alt=""
            className="block size-full"
            aria-hidden="true"
          />
        </div>
      </div>
    </button>
  );
}
