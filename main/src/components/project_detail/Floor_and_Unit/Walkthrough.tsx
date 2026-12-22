import { useNavigate } from "react-router-dom";
import { MEDIA_BASE, isOfflineBuild } from '../../../offlineConfig';

const Walkthrough = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-[100vh] lg:h-screen bg-black">
      {/* Go Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 z-10 px-4 py-2 bg-[#FDAF16] text-black 
        rounded-md shadow hover:bg-gray-200"
      >
        Back
      </button>

      {/* Wistia Video */}
      {isOfflineBuild ? (
      <video
          src={`${MEDIA_BASE}/videos/Golden_Willows/Golden_Willows_Floor_Unit_Walkthrough.mp4`}
        title="Walkthrough Video"
        className="w-full h-full"
          playsInline controls
      />
      ) : (
      <iframe
        src="https://fast.wistia.net/embed/iframe/bbkkdvtoa8"
        title="Walkthrough Video"
        className="w-full h-full"
        allow="autoplay; fullscreen"
        allowFullScreen
        frameBorder="0"
      />
      )}
    </div>
  );
};

export default Walkthrough;