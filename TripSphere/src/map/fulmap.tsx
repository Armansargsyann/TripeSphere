import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapFull() {
  return (
    <div className="w-screen h-screen fixed top-0 left-0 z-50">
      <MapContainer
        center={[40.1772, 44.50349]}
        zoom={4}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[40.1772, 44.50349]}>
          <Popup>Yerevan, Armenia</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
