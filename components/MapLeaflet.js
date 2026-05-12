"use client";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Leaflet 기본 마커 아이콘 경로 수동 지정 (webpack 번들링 문제 방지)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// 알바 핀 커스텀 마커 (오렌지 원형)
function createJobPin() {
  const html = `
    <div style="
      width: 32px; height: 32px;
      background: #FF6D12;
      border: 2.5px solid #fff;
      border-radius: 50%;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    "></div>
  `;
  return L.divIcon({
    html,
    className: "",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

export default function MapLeaflet({ jobs = [] }) {
  return (
    <MapContainer
      center={[37.4979, 127.0276]}
      zoom={15}
      style={{ width: "100%", height: "100%" }}
      zoomControl={false}
      attributionControl={false}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {jobs.map((job) => (
        <Marker
          key={job.id}
          position={[job.lat, job.lng]}
          icon={createJobPin()}
        />
      ))}
    </MapContainer>
  );
}
