import { Link } from "react-router-dom";

export default function BookshelfBtn() {
  return (
    <Link
      to="/bookshelf"
      className="block h-[29.5px] relative shrink-0 w-[34px]"
      aria-label="個人書櫃"
      data-name="HomebookshelfBtn"
    >
      <img src="/images/BookshelfIcon.svg" alt="" className="block size-full" />
    </Link>
  );
}
