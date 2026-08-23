import { GeoCoordinates, UserLocation, HardwareItem } from '../types';

// Predefined Popular Student Hubs & Cities for quick location selection
export const POPULAR_LOCATIONS: UserLocation[] = [
  {
    city: 'Pune',
    state: 'Maharashtra',
    label: 'Pune (Shivajinagar / Central)',
    lat: 18.5308,
    lng: 73.8553,
  },
  {
    city: 'Pune',
    state: 'Maharashtra',
    label: 'Pune (Lohegaon / Viman Nagar)',
    lat: 18.5793,
    lng: 73.9089,
  },
  {
    city: 'Pune',
    state: 'Maharashtra',
    label: 'Pune (Hinjawadi IT Hub)',
    lat: 18.5913,
    lng: 73.7389,
  },
  {
    city: 'Mumbai',
    state: 'Maharashtra',
    label: 'Mumbai / Navi Mumbai',
    lat: 19.0760,
    lng: 72.8777,
  },
  {
    city: 'Bengaluru',
    state: 'Karnataka',
    label: 'Bengaluru (Koramangala / Indiranagar)',
    lat: 12.9716,
    lng: 77.5946,
  },
  {
    city: 'Jaipur',
    state: 'Rajasthan',
    label: 'Jaipur / Rajasthan (MNIT & RTU Hub)',
    lat: 26.9124,
    lng: 75.7873,
  },
  {
    city: 'Kota',
    state: 'Rajasthan',
    label: 'Kota / Rajasthan Tech Hub',
    lat: 25.2138,
    lng: 75.8648,
  },
  {
    city: 'Delhi NCR',
    state: 'Delhi',
    label: 'Delhi NCR / Gurgaon',
    lat: 28.6139,
    lng: 77.2090,
  },
  {
    city: 'Hyderabad',
    state: 'Telangana',
    label: 'Hyderabad (Hitec City)',
    lat: 17.4435,
    lng: 78.3772,
  },
];

// Default location (Pune Central) if GPS is pending or not provided
export const DEFAULT_LOCATION: UserLocation = POPULAR_LOCATIONS[0];

/**
 * Calculate Great-Circle Distance using Haversine Formula
 * @returns Distance in kilometers
 */
export function calculateDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  if (lat1 === lat2 && lng1 === lng2) return 0;
  
  const R = 6371; // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
      
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  
  return Math.round(d * 10) / 10; // 1 decimal point precision
}

/**
 * Nicely format distance badge
 */
export function formatDistance(km: number | undefined): string {
  if (km === undefined) return '';
  if (km < 0.5) return 'Within < 500m';
  if (km < 1) return `${Math.round(km * 1000)}m away`;
  if (km < 50) return `${km.toFixed(1)} km away`;
  return `${Math.round(km).toLocaleString()} km away`;
}

/**
 * Approximate closest city name from raw GPS coordinates
 */
export function detectCityFromCoordinates(lat: number, lng: number): { city: string; state: string; label: string } {
  let closest = POPULAR_LOCATIONS[0];
  let minDistance = Infinity;

  for (const loc of POPULAR_LOCATIONS) {
    const dist = calculateDistanceKm(lat, lng, loc.lat, loc.lng);
    if (dist < minDistance) {
      minDistance = dist;
      closest = loc;
    }
  }

  if (minDistance <= 45) {
    return {
      city: closest.city,
      state: closest.state,
      label: `${closest.city} (GPS Detected)`,
    };
  }

  // Generic fallback if farther
  return {
    city: 'Local Area',
    state: 'Current Location',
    label: `GPS (${lat.toFixed(2)}°, ${lng.toFixed(2)}°)`,
  };
}

/**
 * Request real browser geolocation with promise
 */
export async function requestBrowserGeolocation(): Promise<UserLocation> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const detected = detectCityFromCoordinates(latitude, longitude);
        resolve({
          lat: latitude,
          lng: longitude,
          city: detected.city,
          state: detected.state,
          label: detected.label,
          isLiveGps: true,
        });
      },
      (error) => {
        console.warn('Geolocation access failed or denied:', error.message);
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  });
}

/**
 * Attach calculated distances to hardware items relative to user location
 */
export function attachDistancesToItems(
  items: HardwareItem[],
  userLocation: UserLocation | null
): HardwareItem[] {
  if (!userLocation) return items;

  return items.map((item) => {
    const itemCoords = item.coordinates || { lat: 18.5308, lng: 73.8553 };
    const dist = calculateDistanceKm(
      userLocation.lat,
      userLocation.lng,
      itemCoords.lat,
      itemCoords.lng
    );
    return {
      ...item,
      calculatedDistance: dist,
    };
  });
}
