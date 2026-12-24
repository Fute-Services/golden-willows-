import { useNavigate, useParams } from "react-router-dom";
import { MEDIA_BASE, isOfflineBuild } from '../../../offlineConfig';

// Floor-plan walkthroughs as on hiranandanigoldenwillows.com: Marigold and Mayflower have their own,
// every other tower uses the common floor/unit walkthrough.
const VIDEOS: Record<string, { file: string; wistia: string }> = {
  marigold: { file: "Golden_Willows_Marigold_Walkthrough.mp4", wistia: "m66vac4h4r" },
  mayflower: { file: "Golden_Willows_Mayflower_Walkthrough.mp4", wistia: "iq36x6pqxt" },
};
const DEFAULT_VIDEO = { file: "Golden_Willows_Floor_Unit_Walkthrough.mp4", wistia: "bbkkdvtoa8" };

const Walkthrough = () => {
  const navigate = useNavigate();
  const { tower } = useParams<{ tower: string }>();
  const video = VIDEOS[(tower || "").toLowerCase()] || DEFAULT_VIDEO;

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
          src={`${MEDIA_BASE}/videos/Golden_Willows/${video.file}`}
        title="Walkthrough Video"
        className="w-full h-full"
          playsInline controls
      />
      ) : (
      <iframe
        src={`https://fast.wistia.net/embed/iframe/${video.wistia}`}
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