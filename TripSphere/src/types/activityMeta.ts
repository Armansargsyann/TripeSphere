export type ActivityMeta = {
  id: string;
  name: string;
  type?: string | null;
  address?: string | null;
  lat?: number | null;
  lon?: number | null;
  phone?: string[] | null;
  email?: string | null;
  website?: string | null;
  openingHours?: string | null;
  cuisine?: string[] | null;
  images?: string[] | null;
};
