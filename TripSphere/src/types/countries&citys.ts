export interface IdataforpostCountry {
name: string
description: string
country:FileList
}

export interface ICountry {
    name:string;
    _id: string;
    description: string;
    images: string[];
    top: number;
    latitude: number;
    longitude: number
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
}
export interface IpropsForCountryCard {
  name: string
  images: string[]
  startIndex: number
  
}