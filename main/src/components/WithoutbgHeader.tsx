import { Link } from "react-router-dom";
import { cdnFixed } from "../cdn/images";



export default function Header() {
  return (
     <header className="w-screen  absolute z-30 top-2  flex items-center justify-between pr-14  lg:px-5 py-4">
          {/* Video Logo */}
          <div className="flex  justify-between w-full">
            <div className="w-1/2 justify-start flex">
    
              <Link to="/"><img src={cdnFixed("site/logo-1", "https://imagedelivery.net/P8tnuaA1tzTsMrrU-cVoNg/site/logo-1/orig")} className="w-48 h-[47px] object-contain rounded-lg" /></Link>
            </div>
            <div className="w-1/2 justify-end flex">
              <img src={cdnFixed("site/logo-2", "https://imagedelivery.net/P8tnuaA1tzTsMrrU-cVoNg/site/logo-2/orig")} className="w-40 h-[47px] object-contain rounded-lg" />
            </div>
          </div>
    </header>



  );
}
