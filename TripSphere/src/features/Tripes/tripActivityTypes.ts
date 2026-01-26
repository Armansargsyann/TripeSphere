export interface TripActivity {
  _id: string;
  user: string;
  trip: string;
  day: string;
  type: string;
  notes?: string;
  cost?: number;
  currency?: string;
  activity: TripActivityPlace;

  // Frontend convenience fields (derived)
  tripDayId?: string;
  cityId?: string;
  activityId?: string;
}

export interface CreateTripActivityDTO {
  tripDayId: string;
  cityId: string;
  activityId: string;
  notes?: string;
  cost?: number;
}

export interface CreateNightActivityDTO {
  tripDayId: string;
  cityId: string;
  nightActivityId: string;
  notes?: string;
  cost?: number;
}

export interface UpdateTripActivityDTO {
  notes?: string;
  cost?: number;
}

export interface TripActivityPlace {
  id: string;
  name: string;
  address?: string;
  lat?: number;
  lon?: number;
  images?: string[];
  website?: string;
  openingHours?: string;
}
