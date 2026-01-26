export interface ICity {
  _id: string;
  id: string;
  name: string;
  description: string;
  images: string[];
  lat: number;
  lon: number;
  countryId: string;
  top?: number;
}


export interface CityState {
  cities: ICity[];
  selectedCity: ICity | null;

  loadingFetch: boolean;
  loadingCreate: boolean;
  loadingUpdate: boolean;
  loadingDelete: boolean;
  loadingDeletePhoto: boolean;

  errorFetch: string | null;
  errorCreate: string | null;
  errorUpdate: string | null;
  errorDelete: string | null;
  errorDeletePhoto: string | null;

  successCreate: string | null;
  successUpdate: string | null;
  successDelete: string | null;
}
