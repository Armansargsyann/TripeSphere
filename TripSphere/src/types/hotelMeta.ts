export type HotelMeta = {
  id: string;
  name: string;
  type?: string;
  address?: string | null;
  lat?: number | null;
  lon?: number | null;
  stars?: number | null;
  rooms?: number | null;
  phone?: string[] | null;
  website?: string | null;
  email?: string | null;
  image?: string | null;
  images?: string[] | null;
};
