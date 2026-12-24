import { projecthighexterior as bgImage } from '../cdn/images';
import Header from '../components/Header';
import { MEDIA_BASE, isOfflineBuild } from '../offlineConfig';
import { useNavigate } from "react-router-dom";



export default function LocationPage_Gold() {
  const navigate = useNavigate();
  return (
    <div
      className="h-screen w-screen relative bg-cover bg-no-repeat overflow-hidden bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Header />
      <div className='absolute bg-black/70 h-screen w-screen'></div>

      {/* Wistia video overlay using iframe */}
      <div className="absolute top-[30%] md:top-[20%] lg:top-5 left-0 w-full h-full flex items-center justify-center text-white">
        <div
          style={{
            position: "absolute",
            width: "80%",        // ⬅ increased width (was 66%)
            height: "80%",       // ⬅ slightly taller
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          {isOfflineBuild ? (
          <video
              src={`${MEDIA_BASE}/videos/Golden_Willows/Golden_Willows_Location_Map.mp4`}
            title="Wistia Video"
            style={{
              width: "100%",
              height: "100%",
              border: "0",
            }}
              autoPlay muted playsInline controls
          />
          ) : (
          <iframe
            src="https://fast.wistia.net/embed/iframe/nxzj4cbvyh?videoFoam=true&autoplay=1&muted=1&playbar=false"
            title="Wistia Video"
            allow="autoplay; fullscreen"
            allowFullScreen
            style={{
              width: "100%",
              height: "100%",
              border: "0",
            }}
          />
          )}
        </div>
      </div>
      {/* 360 view button, as on the live site's Location page */}
      <div className="absolute bottom-[110px] right-6 z-30">
        <button
          onClick={() => navigate('/location_360')}
          className="bg-black/50 hover:bg-black/70 text-white w-16 h-16 rounded-full text-[18px] font-bold flex items-center justify-center transition"
        >
          360°
        </button>
      </div>
      {/* <Navbar /> */}

    </div>
  );
}


