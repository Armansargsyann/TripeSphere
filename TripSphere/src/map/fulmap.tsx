import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPinned, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { gettopCountres } from "../features/Adminconfig/AdminconfigApi";
import getImageSrc from "../utils/getImageSrc";


const createDotIcon = (color: string) =>
  L.divIcon({
    className: "",
    html: `<div style="width:18px;height:18px;border-radius:999px;background:${color};box-shadow:0 0 0 4px rgba(255,255,255,0.15),0 12px 28px rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.4)"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });

const countryIcon = createDotIcon("rgba(56,189,248,0.9)");
const cityIcon = createDotIcon("rgba(244,114,182,0.9)");

interface BoundsSetterProps {
  markers: [number, number][];
}
function BoundsSetter({ markers }: BoundsSetterProps) {
  const map = useMap();
  useEffect(() => {
    if (markers.length > 0) {
      map.fitBounds(markers, { padding: [50, 50] });
    }
  }, [markers, map]);
  return null;
}
type MapPlace = {
  id: string;
  name: string;
  description?: string;
  images?: string[];
  lat: number;
  lon: number;
  kind: "country" | "city";
};

export default function MapFull() {
  const dispatch = useAppDispatch();
  const { countries, loading } = useAppSelector((state) => state.adminconfig);
  const { t } = useTranslation();
  const debugImages = import.meta.env.VITE_DEBUG_IMAGES === "true";
  const [selectedPlace, setSelectedPlace] = useState<MapPlace | null>(null);
  const safe = (key: string, fallback: string) => (t(key) !== key ? t(key) : fallback);

  useEffect(() => {
    if (!countries.length && !loading) {
      dispatch(gettopCountres());
    }
  }, [countries.length, dispatch, loading]);

  const countryPlaces = useMemo<MapPlace[]>(() => {
    return (countries || [])
      .filter((c) => typeof c.lat === "number" && typeof c.lon === "number")
      .map((c) => ({
        id: c._id,
        name: c.name,
        description: c.description,
        images: c.images,
        lat: c.lat,
        lon: c.lon,
        kind: "country",
      }));
  }, [countries]);

  const cityPlaces = useMemo<MapPlace[]>(() => {
    return (countries || [])
      .flatMap((c) => c.cities || [])
      .filter((c) => typeof c.lat === "number" && typeof c.lon === "number")
      .map((c) => ({
        id: c._id || c.id,
        name: c.name,
        description: c.description,
        images: c.images,
        lat: c.lat,
        lon: c.lon,
        kind: "city",
      }));
  }, [countries]);

  const allMarkers: [number, number][] = useMemo(
    () => [...countryPlaces, ...cityPlaces].map((p) => [p.lat, p.lon]),
    [countryPlaces, cityPlaces]
  );

  return (
    <section className="relative min-h-screen bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),transparent_45%),radial-gradient(circle_at_70%_20%,_rgba(244,114,182,0.14),transparent_40%)]" />

      <div className="relative h-screen w-screen">
        <MapContainer
          center={[40.1772, 44.50349]}
          zoom={4}
          scrollWheelZoom
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {countryPlaces.map((place) => (
            <Marker
              key={`country-${place.id}`}
              position={[place.lat, place.lon]}
              icon={countryIcon}
              eventHandlers={{
                click: () => setSelectedPlace(place),
              }}
            />
          ))}

          {cityPlaces.map((place) => (
            <Marker
              key={`city-${place.id}`}
              position={[place.lat, place.lon]}
              icon={cityIcon}
              eventHandlers={{
                click: () => setSelectedPlace(place),
              }}
            />
          ))}

          <BoundsSetter markers={allMarkers} />
        </MapContainer>

        <div className="pointer-events-none absolute left-6 top-6 z-[1000] rounded-3xl border border-white/15 bg-white/10 px-5 py-4 text-white shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/70">
            <MapPinned className="h-4 w-4 text-cyan-200" />
            {safe("mapPage.explore", "Explore")}
          </div>
          <h1 className="mt-2 text-2xl font-bold">
            {safe("mapPage.title", "TripSphere Atlas")}
          </h1>
          <p className="mt-1 text-xs text-slate-200/70">
            {safe("mapPage.subtitle", "Discover countries and cities with rich details.")}
          </p>
        </div>

        {selectedPlace ? (
          <aside className="absolute right-6 top-6 z-[1000] w-[320px] max-w-[90vw] rounded-3xl border border-white/15 bg-slate-900/80 p-5 text-white shadow-[0_18px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-[0.3em] text-white/60">
                {selectedPlace.kind === "country"
                  ? safe("mapPage.country", "Country")
                  : safe("mapPage.city", "City")}
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlace(null)}
                className="rounded-full bg-white/10 p-1.5 text-white/70 transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h2 className="mt-3 text-xl font-semibold">{selectedPlace.name}</h2>
            <p className="mt-2 text-sm text-slate-200/80">
              {selectedPlace.description || safe("mapPage.noDescription", "No description available.")}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {(selectedPlace.images || []).slice(0, 3).map((img) => (
                <div key={img} className="overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={`${import.meta.env.VITE_API_BASE_URL}${getImageSrc(img)}`}
                    alt={selectedPlace.name}
                    className="h-20 w-full object-cover"
                    loading="lazy"
                    onLoad={(e) => {
                      if (!debugImages) return;
                      const finalSrc = (e.currentTarget as HTMLImageElement).currentSrc;
                      console.info("[MapFull] image loaded", {
                        place: selectedPlace.name,
                        raw: img,
                        src: finalSrc,
                      });
                    }}
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      if (debugImages) {
                        console.warn("[MapFull] image failed", {
                          place: selectedPlace.name,
                          raw: img,
                          src: target.currentSrc,
                        });
                      }
                      if (target.dataset.fallbackApplied === "true") return;
                      target.dataset.fallbackApplied = "true";
                      target.src = getImageSrc(undefined, "/jpg1.jpg");
                    }}
                  />
                </div>
              ))}
              {!selectedPlace.images?.length ? (
                <div className="col-span-3 rounded-xl border border-white/10 bg-white/5 p-3 text-center text-xs text-slate-200/70">
                  {safe("mapPage.noImages", "No images available.")}
                </div>
              ) : null}
            </div>

            <div className="mt-4 flex gap-2">
              <button className="flex-1 rounded-xl bg-cyan-400 px-3 py-2 text-xs font-semibold text-slate-900 transition hover:bg-cyan-300">
                {safe("mapPage.viewTrips", "View Trips")}
              </button>
              <button className="flex-1 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20">
                {safe("mapPage.createTrip", "Create Trip")}
              </button>
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
