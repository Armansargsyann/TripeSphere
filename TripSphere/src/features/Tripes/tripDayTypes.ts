import type { TripDay as TripDayEntity } from "../../types/tripes";

export type TripDay = TripDayEntity;

export interface CreateTripDayDTO {
  tripId: string;
  order: number;
  cityId: string;
  hotelId?: string;
}

export interface UpdateTripDayDTO {
  id: string;
  cityId: string;
  hotelId?: string;
}
