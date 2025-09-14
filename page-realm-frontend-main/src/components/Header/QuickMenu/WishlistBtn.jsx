import { Link } from "react-router-dom";

export default function WishlistBtn() {
  return (
    <Link
      to="/wishlist"
      className="block h-[26.5px] relative shrink-0 w-[29px]"
      aria-label="願望清單"
      data-name="HomeWishlistBtn"
    >
      <img src="/images/HeartIcon.svg" alt="" className="block size-full" />
    </Link>
  );
}
