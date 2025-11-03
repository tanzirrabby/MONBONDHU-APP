import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import "leaflet/dist/leaflet.css";
import "../App.css";

export default function HealthMap() {
  const clinics = [
    { name: "গ্রাম ক্লিনিক", position: [23.8103, 90.4125], desc: "Tuesday, Thursday Open" },
  ];

  return (
    <div className="container">
      <h2>Community Health Map</h2>
      <MapContainer center={[23.8103, 90.4125]} zoom={8} style={{ height: "400px", width: "100%" }}>
        <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'/>
        {clinics.map((c, idx) => (
          <Marker key={idx} position={c.position}>
            <Popup>{c.name}<br/>{c.desc}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
