import { Link } from "react-router-dom";

export default function CartBtn() {
  return (
    <Link
      to="/cart"
      className="block relative shrink-0 size-[29px]"
      aria-label="購物車"
      data-name="HomeCartBtn"
    >
      <img src="/images/CartIcon.svg" alt="" className="block size-full" />
    </Link>
  );
}
