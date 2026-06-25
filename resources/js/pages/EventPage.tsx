import EventCard from "@/components/EventCard";

interface Event {
    id: number;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    category: string;
    quota: number;
    filled: number;
    isOpen: boolean;
}

const events: Event[] = [
    {
        id: 1,
        title: "Web Dev Workshop 4",
        description: "Pelajari cara membangun SPA modern dengan Laravel 13, Inertia.js, dan React tanpa REST API.",
        date: "28 Juni 2026",
        time: "09.00 – 12.00 WIB",
        location: "Lab Komputer",
        category: "Workshop",
        quota: 30,
        filled: 18,
        isOpen: true,
    },
    {
        id: 2,
        title: "Hackathon 2026",
        description: "Kompetisi pemrograman bergengsi tingkat universitas. Buktikan kemampuan terbaikmu bersama tim!",
        date: "5 Juli 2026",
        time: "08.00 – 17.00 WIB",
        location: "Gedung Rektorat Utama",
        category: "Kompetisi",
        quota: 50,
        filled: 50,
        isOpen: false,
    },
];

export default function EventPage() {
    return (
        <div className="min-h-screen bg-slate-50 p-8">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">SISTEM INFORMASI EVENT 2026</h1>
            <p className="text-sm text-slate-500 mb-6">Temukan dan daftarkan dirimu ke acara pilihan untuk menjadi yang terbaik!</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {events.map((event) => (
                    <EventCard key={event.id} {...event} />
                ))}
            </div>
        </div>
    );
}