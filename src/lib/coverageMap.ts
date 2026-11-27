interface LatLng {
  lat: number;
  lng: number;
}

interface MapPoint {
  x: number;
  y: number;
}

const zoom = 11;
const tileSize = 256;
const worldSize = tileSize * 2 ** zoom;

const bounds = { north: 26.1, west: -100.86 };

export const coverageMapImage = { src: "/images/mapa-cobertura.jpg", width: 1602, height: 1390 };

export const coverageCenter: LatLng = { lat: 25.6694, lng: -100.3097 };

export const coverageRadiusKm = 35;

export const areaCoordinates: Record<string, LatLng> = {
  Monterrey: { lat: 25.6866, lng: -100.3161 },
  "San Pedro Garza García": { lat: 25.6573, lng: -100.4026 },
  Guadalupe: { lat: 25.6775, lng: -100.2597 },
  "San Nicolás de los Garza": { lat: 25.7442, lng: -100.3021 },
  Apodaca: { lat: 25.7817, lng: -100.1886 },
  "General Escobedo": { lat: 25.7933, lng: -100.3133 },
  Pesquería: { lat: 25.7853, lng: -100.0517 },
  Juárez: { lat: 25.6464, lng: -100.0956 },
  "Santa Catarina": { lat: 25.6733, lng: -100.4583 },
  García: { lat: 25.8103, lng: -100.5928 },
  Santiago: { lat: 25.4253, lng: -100.1517 },
};

const projectToWorld = ({ lat, lng }: LatLng): MapPoint => {
  const sin = Math.sin((lat * Math.PI) / 180);
  return {
    x: ((lng + 180) / 360) * worldSize,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * worldSize,
  };
};

const origin = projectToWorld({ lat: bounds.north, lng: bounds.west });

export const projectToMap = (point: LatLng): MapPoint => {
  const world = projectToWorld(point);

  return {
    x: Math.round(world.x - origin.x),
    y: Math.round(world.y - origin.y)
  };
};

export const kmToMapPixels = (km: number, lat: number = coverageCenter.lat): number => {
  const metersPerPixel = (156543.03392 * Math.cos((lat * Math.PI) / 180)) / 2 ** zoom;
  return Math.round((km * 1000) / metersPerPixel);
};
