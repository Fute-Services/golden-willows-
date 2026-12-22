import { HOME_URL, isOfflineBuild, media } from '../offlineConfig';
import WithoutbgHeader from '../components/WithoutbgHeader'
import { RiArrowGoBackLine } from "react-icons/ri";

export default function EntrancePageGoldenWillows() {

   
    return (<>

        <div className="w-screen h-screen">
            <WithoutbgHeader />
            {/* Externally hosted tour. The self-hosted copy still lives in
                public/pano/pano1 (its tiles stream from Cloudflare Images) if
                this ever needs to point back at /pano/pano1/index.html. */}
            <iframe
                src={media("tours/Golden_Willows_Entrance_360_Tour_Panvel/index.html", "https://futeservices.com/25-26/Hiranandani%20Golden%20Willows%20Panvel%20360/index.html")}
                className="w-full h-full border-0"
                title="Pano2VR Tour"
            ></iframe>

            {/* Overlay Buttons */}
            <div className="absolute bottom-10 right-6 z-30 pointer-events-auto">
                <a href={HOME_URL} {...(isOfflineBuild ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                <button  className="bg-white/70 text-gray-800/90 hover:text-black text-[18px] w-16 h-16 font-bold rounded-full hover:bg-white transition-all duration-300 flex items-center justify-center">
                    <RiArrowGoBackLine size={20} />
                </button></a>
            </div>
        </div>
    </>)
}