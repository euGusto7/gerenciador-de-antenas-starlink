'use client';

import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const markerBase64 =
    'data:image/png;base64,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'

const StaticIcon = L.icon({
    iconUrl: markerBase64,
    iconSize: [45, 45],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40],
});

export default function MapClient({ starlinks }: { starlinks: any[] }) {
    return (
        <MapContainer
            center={[-23.55, -46.63]}
            zoom={5}
            style={{ height: '100vh', width: '100%' }}
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {starlinks.map((s) => (
                <Marker
                    key={s.id}
                    position={[Number(s.latitude), Number(s.longitude)]}
                    icon={StaticIcon}
                >

                    <Tooltip
                        permanent
                        direction="top"
                        offset={[0, -35]}
                        opacity={1}
                    >
                        <strong>{s.serial.split('-').pop()}</strong>
                    </Tooltip>
                    <Popup>
                        <strong>Atena: </strong>
                        {s.serial.includes('-')
                            ? s.serial.split('-').pop()
                            : 'Não Registrado'}
                        <br />
                        <strong>Status: </strong>{s.status}
                        <br />
                        <strong>Responsável: </strong> {s.responsible}
                    </Popup>

                </Marker>
            ))}
        </MapContainer>
    );
}
