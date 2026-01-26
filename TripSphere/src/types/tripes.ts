export interface TripsState {
  trips: ITrip[];
  loading: boolean;
  error: string | null;
}

export interface ITrip {
  _id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  country: string;
  user: string;
  isPrivate: boolean;
  coverImage: string;
  days: Array<TripDay | string>;
}

export interface CreateTripDTO {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  countryId: string;
}

export interface ICreateTripe {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  countryId: string;
  countryName?: string;
}

export interface TripResponse {
  message: string;
  payload: Trip;
}

interface Trip {
  user: string;
  days: number[];
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  country: string;
  budget: Budget;
  isPrivate: boolean;
  _id: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Budget {
  planned: number;
  spent: number;
  currency: string;
}

export interface TripDay {
  _id: string;
  trip: string;
  user: string;
  hotel: Iactivity | null;
  cityName: string;
  cityId?: string;
  order: number;
  date: string;
  activities: Array<TripDayActivity | string>;
  createdAt?: string;
  updatedAt?: string;
}

export interface TripDayActivity {
  _id: string;
  trip: string;
  day: string;
  type: string;
  notes?: string;
  cost?: number;
  currency?: string;
  activity: {
    id: string;
    name: string;
    address?: string;
    lat?: number;
    lon?: number;
    images?: string[];
  };
}

export interface Iactivity {
  name: string;
  address: string;
  lat: number;
  lon: number;
  stars: number;
  phone: string[];
  website: string;
  image: string | null;
  id: string;
  images: string[];
  rooms: number | null;
  wikidata: string;
}
