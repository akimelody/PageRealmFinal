import { useState } from "react";
import { normalizeCoverUrl } from "@/utils/coverUrl";

export default function BookCardCoverOnly({
  book,            // { id, title, coverUrl }
  onShowDetail,    // (bookId)=>void
  onAddToList,     // (bookId)=>void
  onRemoveFromList, // (bookId)=>void  // 當處於書單上下文時才會提供
}) {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="bg-white relative rounded-[6px] w-[159px]" data-name="BookListBook">
      <div className="flex flex-col w-[159px] rounded-[6px]">
        <div className="relative w-full rounded-[6px]"  data-name="BLBImg">
          <div className="flex items-center rounded-[6px]">
            <div className="bg-center bg-cover bg-no-repeat h-[226px] w-[159px] "
                 style={{ backgroundImage: `url('${normalizeCoverUrl(book.coverUrl)}')` }}
                 title={book.title} />
          </div>
          <div aria-hidden className="absolute inset-0 border border-[#4b2e2a]" />
        </div>

        <div className="bg-white relative rounded-[3px]">
          <div className="flex items-center">
            <div className="box-border flex items-center px-[5px] py-px w-full relative">
              <button
                className="bg-white rounded-[6px] px-1 py-1.5"
                onClick={()=>setOpenMenu((s)=>!s)}
                aria-haspopup="menu"
                aria-expanded={openMenu}
                title="更多"
              >
                <span className="text-[#374c77] text-[20px] font-extrabold leading-none">···</span>
              </button>
            </div>
          </div>

          {openMenu && (
            <div className="absolute right-2 bottom-12 z-10 w-40 rounded-md border border-[#374c77] bg-white ">
              <button className="block w-full px-3 py-2 text-left hover:bg-[#fffdfb]"
                      onClick={()=>{ setOpenMenu(false); onShowDetail?.(book.id); }}>
                書籍詳情
              </button>
              <button className="block w-full px-3 py-2 text-left hover:bg-[#fffdfb]"
                      onClick={()=>{ setOpenMenu(false); onAddToList?.(book.id); }}>
                加入書單
              </button>
              {onRemoveFromList && (
                <button className="block w-full px-3 py-2 text-left hover:bg-[#fffdfb] text-red-600"
                        onClick={()=>{ setOpenMenu(false); onRemoveFromList?.(book.id); }}>
                  從書單中移除
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 rounded-[3px] border border-[#374c77] pointer-events-none" />
    </div>
  );
}
