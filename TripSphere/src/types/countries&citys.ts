import type { ICity } from "./city";

export interface IdataforpostCountry {
  name: string;
  description: string;
  country: FileList;
}

export interface ICountry {
  name: string;
  _id: string;
  description: string;
  images: string[];
  top: number;
  lat: number;
  lon: number;
  cities?: ICity[];
}

export interface ImagePreview {
  id: number;
  url: string;
}

export interface IdataforpostCity {
  name: string;
  description: string;
  countryName: string;
  city: FileList;
}

export interface IAdminConfigState {
  countries: ICountry[];
  currentCountry: ICountry | null;
  loading: boolean;
  error: string | null;
  successMessage: string | null;
  posts: Ipost[];
  statitistics: any;
}

export interface IpropsForCountryCard {
  name: string;
  images: string[];
  startIndex: number;
}

export interface Ipost {
  title: string;
  content: string;
  cityId: string;
  images: string[];
  userId: string;
}
