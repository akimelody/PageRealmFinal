import { Link } from "react-router-dom";


export default function Logo() {
  return (
    <Link to="/">
      <div className="box-border content-stretch flex items-start justify-start overflow-clip px-[29px] py-[9px] relative shrink-0 w-[195px]" data-name="Logo">
      <div
        className="aspect-[1024/539] basis-0 bg-center bg-cover bg-no-repeat grow min-h-px min-w-px relative rounded-[5px] shrink-0"
        data-name="PageRealm_LOGO_01_1 1"
        style={{ backgroundImage: "url('/images/PageRealm_LOGO_01_1.png')" }}
      >
        <div aria-hidden="true" className="absolute border-2 border-[#c86b42] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      </div>
    </div>
    </Link>
  );
}
