import dynamic from 'next/dynamic';

const MapClient = dynamic(() => import('./MapClient'), {
    ssr: false,
});

export default async function MapPage() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/starlinks`, {
        cache: 'no-store',
    });

    const starlinks = await res.json();

    const activeStarlinks = starlinks.filter(
        (s: any) => s.status === 'ATIVO'
    );

    return (
        <div className="h-[calc(100vh-80px)] rounded-xl overflow-hidden">
            <MapClient starlinks={activeStarlinks} />
        </div>
    );
}
