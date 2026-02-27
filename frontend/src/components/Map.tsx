'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
    iconUrl: '/marker-icon.png',
    shadowUrl: '/marker-shadow.png',
});

export default function Map({ points }: { points: any[] }) {
    return (
        <MapContainer
            center={[-23.55, -46.63]}
            zoom={5}
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                attribution="© OpenStreetMap"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {points.map((p) => (
                <Marker key={p.id} position={[p.latitude, p.longitude]}>
                    <Popup>
                        <strong>{p.serial}</strong>
                        <br />
                        {p.status}
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
