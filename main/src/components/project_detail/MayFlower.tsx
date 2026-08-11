import { mayflowerTowermayflower1 as bgImage } from '../../cdn/images';
import { IoReturnUpBackOutline } from "react-icons/io5";

import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { floorsData, description } from './Floor_and_Unit/mayflower';

// Helper function to format floor name to ordinal (e.g., "Floor 3" -> "3rd Floor")
const getOrdinalFloorName = (name: string) => {
  const match = name.match(/\d+/);
  if (!match) return name;
  const num = parseInt(match[0]);
  let suffix = "th";
  if (num % 10 === 1 && num % 100 !== 11) suffix = "st";
  else if (num % 10 === 2 && num % 100 !== 12) suffix = "nd";
  else if (num % 10 === 3 && num % 100 !== 13) suffix = "rd";
  return `${num}${suffix} Floor`;
};

export default function MayFlower() {
  const navigate = useNavigate();
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [clickedId, setClickedId] = useState<number | null>(null);

  const handleBack = () => navigate("/projectdetails");

  return (
    <div className="relative h-screen w-screen overflow-hidden flex justify-center items-center bg-[#1e2329] select-none">
      {/* Wrapper locked to exact dimensions matching viewBox */}
      <div className="relative w-full max-h-screen aspect-[4096/2427]">
        <img
          src={bgImage}
          alt="Mayflower Tower"
          className="absolute top-0 left-0 w-full h-full object-fill pointer-events-none"
        />

        <svg
          viewBox="0 0 4096 2427"
          preserveAspectRatio="none"
          className="absolute top-0 left-0 w-full h-full z-20 pointer-events-auto"
        >
          {floorsData.map((floor) => {
            const hasPolygon = !!floor.polygon;
            let yCenter = 0;
            let xMax = 0;
            if (hasPolygon) {
              const yCoords = floor.polygon.split(',').map(Number).filter((_: number, idx: number) => idx % 2 === 1);
              const yMin = Math.min(...yCoords);
              const yMaxCoords = Math.max(...yCoords);
              yCenter = (yMin + yMaxCoords) / 2;

              const xCoords = floor.polygon.split(',').map(Number).filter((_: number, idx: number) => idx % 2 === 0);
              xMax = Math.max(...xCoords);
            }

            const isHovered = hoveredId === floor.id;
            const isClicked = clickedId === floor.id;

            return (
              <g key={floor.id}>
                <polygon
                  points={floor.polygon}
                  fill={isHovered || isClicked ? "rgba(251, 191, 36, 0.3)" : "transparent"}
                  stroke={isHovered || isClicked ? "#fdaf17" : "transparent"}
                  strokeWidth="3.5"
                  className="cursor-pointer transition-all duration-300 outline-none focus:outline-none focus:stroke-none"
                  onMouseEnter={() => setHoveredId(floor.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setClickedId(floor.id === clickedId ? null : floor.id)}
                  onDoubleClick={() => navigate(`/mayflower_floor/${floor.id}`)}
                />

                <g
                  className="pointer-events-none"
                  style={{
                    opacity: isClicked || isHovered ? 1 : 0,
                    transition: "opacity 0.2s ease"
                  }}
                >
                  {/* Tooltip base arrow pointing left */}
                  <polygon
                    points={`${xMax + 20},${yCenter - 10} ${xMax + 20},${yCenter + 10} ${xMax + 5},${yCenter}`}
                    fill="#fdaf17"
                  />
                  {/* Tooltip rounded rectangle */}
                  <rect
                    x={xMax + 20}
                    y={yCenter - 32}
                    width="240"
                    height="64"
                    rx="10"
                    fill="#fdaf17"
                  />
                  {/* Tooltip text */}
                  <text
                    x={xMax + 140}
                    y={yCenter + 9}
                    fill="#ffffff"
                    fontSize="28"
                    fontWeight="bold"
                    textAnchor="middle"
                    style={{ fontFamily: "'Outfit', 'Inter', sans-serif" }}
                  >
                    {getOrdinalFloorName(floor.name)}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Back Button */}
      <div
        onClick={handleBack}
        className="absolute bottom-24 left-6 p-2 bg-black/[0.07] backdrop-blur-xl border border-white/15 w-[55px] h-[55px] flex items-center justify-center rounded-full z-20 cursor-pointer hover:bg-white/15 hover:border-amber-400 transition-all duration-300"
      >
        <IoReturnUpBackOutline size={30} color="white" />
      </div>

      {/* Content Box */}
      <div className="absolute z-20 bottom-24 right-6 p-6 bg-black/[0.3] backdrop-blur-xl border border-white/15 rounded-2xl max-w-sm text-center text-white shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
        {description.map((item, index) => (
          <div key={index}>
            <h2 className="text-xl font-bold mb-2 tracking-wide text-amber-400">
              Tower Name: {item.towerName}
            </h2>
            <p className="text-sm text-gray-200 leading-relaxed">
              Configuration Available:<br />
              <span className="text-lg font-semibold text-white mt-1 inline-block bg-amber-500/25 px-5 py-1.5 rounded-full border border-amber-500/40 shadow-inner">
                {item.configuration}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
