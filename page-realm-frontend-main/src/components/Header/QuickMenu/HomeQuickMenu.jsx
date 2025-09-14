import BookshelfBtn from "./BookshelfBtn";
import MessageBtn from "./MessageBtn";
import WishlistBtn from "./WishlistBtn";
import CartBtn from "./CartBtn";
import UserBtn from "./UserBtn";

function HomeQuickMenuContainer() {
  return (
    <div className="box-border content-stretch flex gap-[25px] items-center justify-start overflow-clip px-5 py-[5px] relative shrink-0" data-name="HomeQuickMenuContainer">
      <BookshelfBtn />
      <MessageBtn />
      <WishlistBtn />
      <CartBtn />
    </div>
  );
}

export default function HomeQuickMenu() {
  return (
    <div className="box-border content-stretch cursor-pointer flex gap-5 items-end justify-center overflow-clip pl-0 pr-[30px] py-5 relative self-stretch shrink-0" data-name="HomeQuckyMenu">
      <HomeQuickMenuContainer />
      <UserBtn />
    </div>
  );
}
