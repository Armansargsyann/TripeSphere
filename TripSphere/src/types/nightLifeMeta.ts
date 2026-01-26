export type NightLifeMeta = {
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
};
