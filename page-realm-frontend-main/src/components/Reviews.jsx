// src/components/Reviews.jsx
import { IMG_AVATAR_DEF } from "@/assets/assets";

export default function Reviews({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return <p className="text-[#4b2e2a]">暫無評論</p>;
  }
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-[#4b2e2a]">評論（{items.length}）</h2>
      <div className="flex flex-col gap-4">
        {items.map((r, i) => (
          <ReviewCard key={r?.reviewId ?? r?.id ?? r?.review_id ?? `rv-${i}`} r={r} />
        ))}
      </div>
    </section>
  );
}

function ReviewCard({ r }) {
  const url = r?.userAvatarUrl ?? r?.avatarUrl ?? r?.avatar_url ?? IMG_AVATAR_DEF;
  const name = r?.userDisplayName ?? r?.userName ?? r?.username ?? r?.author ?? "匿名";
  const rating = r?.rating ?? r?.score ?? r?.stars ?? "-";
  const rawTs = r?.createdAt ?? r?.created_at ?? r?.timestamp ?? r?.createdOn;
  const ts = rawTs ? String(rawTs).replace("T", " ").slice(0, 16) : "";

  return (
    <div className="border rounded-md p-5">
      <div className="flex gap-5">
        <div className="w-[146px] shrink-0 flex flex-col items-center gap-3">
          <div
            className="w-[146px] h-[146px] rounded bg-center bg-cover bg-no-repeat border"
            style={{ backgroundImage: `url('${url}')` }}
          />
          <div className="text-[#ff873d] font-semibold">評分：{rating}</div>
        </div>
        <div className="flex-1">
          <div className="mb-1 text-[20px] font-semibold italic text-[#4b2e2a]">{name}</div>
          <div className="text-[18px] leading-relaxed text-[#4b2e2a]">{r?.body}</div>
          {ts && <div className="text-xs text-[#7388b3] mt-2">{ts}</div>}
        </div>
      </div>
    </div>
  );
}
