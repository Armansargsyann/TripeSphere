import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import type { Place } from "../types/formap";

// Fix Leaflet default icon
interface DefaultIconWithPrivate extends L.Icon.Default {
  _getIconUrl?: () => void;
}
delete (L.Icon.Default.prototype as DefaultIconWithPrivate)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function Map() {
  const places: Place[] = [
    {
      name: "Սևան լիճ",
      position: [40.532, 44.7167],
      description: "Լավագույն վայր լողալու և հանգստանալու համար։",
    },
    {
      name: "Դիլիջան ազգային պարկ",
      position: [40.7402, 44.8646],
      description: "Անտառներով շրջապատված կանաչ դրախտ։",
    },
    {
      name: "Ջերմուկ",
      position: [39.8417, 45.6695],
      description: "Բուժիչ աղբյուրներ և հիանալի բնություն։",
    },
  ];

  return (
    <div
      className="
        max-w-4xl mx-auto p-6
        rounded-[40px] border border-white/10
        bg-gradient-to-br from-slate-900/80 to-slate-800/60
        backdrop-blur-xl shadow-[0_40px_100px_rgba(0,0,0,0.65)]
      "
    >
      {/* Title */}
      <h2
        className="
          text-center text-3xl md:text-4xl font-bold mb-6
          bg-gradient-to-r from-cyan-300 to-blue-400
          bg-clip-text text-transparent
          drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]
        "
      >
        Հանգստյան վայրեր Հայաստանում
      </h2>

      {/* Map */}
      <div className="relative group rounded-3xl overflow-hidden shadow-2xl">

        {/* Hover glow */}
        <div
          className="
            absolute inset-0 rounded-3xl opacity-0 
            group-hover:opacity-100
            bg-gradient-to-br from-cyan-300/15 to-blue-500/20
            blur-2xl transition-all duration-700
          "
        />

        <MapContainer
          center={[40.1792, 44.4991]}
          zoom={8}
          className="
            relative w-full h-[420px] rounded-3xl
            border border-white/10
            transition-transform duration-500
            group-hover:scale-[1.012]
          "
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />

          {places.map((place, i) => (
            <Marker key={i} position={place.position}>
              <Popup>
                <div className="text-center px-1">
                  <h3 className="text-lg font-bold text-blue-700">
                    {place.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {place.description}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
