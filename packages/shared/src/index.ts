export interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  description?: string;
}

export interface Activity {
  id: string;
  locationId: string;
  name: string;
  notes?: string;
}

export interface TripPlan {
  locations: Location[];
  activities: Activity[];
}
