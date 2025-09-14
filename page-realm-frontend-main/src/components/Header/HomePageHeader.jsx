import Logo from "./Logo";
import Searchbar from "./Searchbar/Searchbar";
import HomeQuickMenu from "./QuickMenu/HomeQuickMenu";

function SearchbarWrapper() {
  return (
    <div className="basis-0 grow h-[90px] min-h-px min-w-px relative shrink-0" data-name="SearchbarWrapper">
      <div className="overflow-clip relative size-full">
        <div className="box-border content-stretch flex h-[90px] items-start justify-start p-[23px] relative w-full">
          <Searchbar />
        </div>
      </div>
    </div>
  );
}

export default function HomePageHeader() {
  return (
    <header className="bg-[#fffdfb] relative shrink-0 w-full" data-name="HomePageHeader">
      <div className="overflow-clip relative size-full">
        <div className="box-border content-stretch flex items-start justify-start pl-[30px] pr-0 py-0 relative w-full">
          <Logo />
          <SearchbarWrapper />
          <HomeQuickMenu />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#4b2e2a] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
    </header>
  );
}
