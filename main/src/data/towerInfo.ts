// Facts shown in the side panel of each tower's floor plan page, as published on
// hiranandanigoldenwillows.com (typical floors and refuge floors 6, 11, 16, 21, 26, 31, 36).
export type TowerInfo = {
  config: string;
  refugeConfig: string;
  apartments: number;
  refugeApartments: number;
  views: string;
};

export const TOWER_INFO: Record<string, TowerInfo> = {
  jasmine:   { config: "2 BHK",         refugeConfig: "2 BHK",                apartments: 8, refugeApartments: 8, views: "Garden and Temple" },
  lavender:  { config: "2 BHK",         refugeConfig: "2 BHK",                apartments: 8, refugeApartments: 8, views: "Garden and Temple" },
  orchid:    { config: "2 BHK",         refugeConfig: "2 BHK",                apartments: 8, refugeApartments: 7, views: "Forest, River and Hill" },
  iris:      { config: "3 BHK",         refugeConfig: "3 BHK & 4 BHK",        apartments: 4, refugeApartments: 3, views: "Forest, River and Hill" },
  acacia:    { config: "1 BHK & 2 BHK", refugeConfig: "1 BHK & 2 BHK",        apartments: 8, refugeApartments: 7, views: "Forest, River and Hill" },
  mayflower: { config: "3 BHK & 4 BHK", refugeConfig: "2 BHK, 3 BHK & 4 BHK", apartments: 4, refugeApartments: 4, views: "Garden and Hill" },
  marigold:  { config: "2 BHK & 3 BHK", refugeConfig: "2 BHK & 3 BHK & 4 BHK", apartments: 6, refugeApartments: 5, views: "Garden and Hill View" },
  zenia:     { config: "3 BHK",         refugeConfig: "2 BHK & 3 BHK",        apartments: 4, refugeApartments: 4, views: "Garden and Hill View" },
  aster:     { config: "3 BHK",         refugeConfig: "3 BHK",                apartments: 4, refugeApartments: 4, views: "Garden and Hill View" },
};

export const REFUGE_FLOORS = [6, 11, 16, 21, 26, 31, 36];

/** Panel facts for a tower on a given floor number. */
export function towerInfo(towerName: string, floorNumber: number) {
  const t = TOWER_INFO[towerName.toLowerCase()];
  if (!t) return null;
  const refuge = REFUGE_FLOORS.includes(floorNumber);
  return {
    config: refuge ? t.refugeConfig : t.config,
    apartments: refuge ? t.refugeApartments : t.apartments,
    views: t.views,
  };
}
