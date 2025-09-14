import { Link } from "react-router-dom";

export default function UserBtn() {
  return (
    <Link
      to="/user-main"
      className="block relative shrink-0 size-11"
      aria-label="使用者資料"
      data-name="HomeUserBtn"
    >
      <img src="/images/UserIcon.svg" alt="" className="block size-full" />
    </Link>
  );
}
