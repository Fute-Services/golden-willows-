import { useNavigate } from "react-router-dom";
import { RiArrowGoBackLine } from "react-icons/ri";
import { media } from "../offlineConfig";

// Location 360 view, opened from the 360 button on the Location page (same tour as hiranandanigoldenwillows.com/360.php)
export default function Location360_Gold() {
    const navigate = useNavigate();
    return (<>
        <iframe
            src={media("tours/Location_360_Tour_HFC/index.html", "https://futeservices.com/26-27/Hiranadani/HFC/index.html")}
            title="360 View"
            className="w-screen h-screen border-none"
            allowFullScreen
        />
        <div className="absolute bottom-10 right-6 z-30 pointer-events-auto">
            <button onClick={() => navigate(-1)} className="bg-white/70 text-gray-800/90 hover:text-black text-[18px] w-16 h-16 font-bold rounded-full hover:bg-white transition-all duration-300 flex items-center justify-center">
                <RiArrowGoBackLine size={20} />
            </button>
        </div>
    </>);
}
