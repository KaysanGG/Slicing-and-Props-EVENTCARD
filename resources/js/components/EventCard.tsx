interface EventCardProps {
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

const categoryStyle: Record<string, { bg: string; icon: string; color: string; border: string }> = {
    Workshop: { bg: "#EAF3DE", icon: "ti-code", color: "#3B6D11", border: "#97C459" },
    Kompetisi: { bg: "#FAEEDA", icon: "ti-trophy", color: "#854F0B", border: "#EF9F27" },
    Seminar: { bg: "#E6F1FB", icon: "ti-microphone", color: "#185FA5", border: "#85B7EB" },
};

export default function EventCard({
    title, description, date, time, location, category, quota, filled, isOpen,
}: EventCardProps) {
    const style = categoryStyle[category] ?? categoryStyle["Workshop"];
    const sisaKuota = quota - filled;

    return (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div
                className="h-36 flex items-center justify-center relative"
                style={{ backgroundColor: style.bg }}
            >
                <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: style.color }}
                >
                    <i className={`ti ${style.icon} text-3xl`} style={{ color: style.bg }} />
                </div>

                <span
                    className="absolute top-3 left-3 text-xs font-medium px-3 py-1 rounded-full border"
                    style={{ backgroundColor: style.bg, color: style.color, borderColor: style.border }}
                >
                    {category}
                </span>

                <span
                    className="absolute top-3 right-3 text-xs font-medium px-3 py-1 rounded-full border"
                    style={
                        isOpen
                            ? { backgroundColor: "#EAF3DE", color: "#3B6D11", borderColor: "#97C459" }
                            : { backgroundColor: "#FCEBEB", color: "#A32D2D", borderColor: "#F09595" }
                    }
                >
                    {isOpen ? "● Buka" : "● Tutup"}
                </span>
            </div>

            <div className="p-5">
                <h3 className="font-semibold text-slate-800 text-base leading-snug mb-2">{title}</h3>
                <p className="text-xs text-slate-500 mb-4 leading-relaxed">{description}</p>

                <div className="flex flex-col gap-1.5 mb-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <i className="ti ti-calendar text-sm" style={{ color: style.color }} />
                        <span>{date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <i className="ti ti-clock text-sm" style={{ color: style.color }} />
                        <span>{time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <i className="ti ti-map-pin text-sm" style={{ color: style.color }} />
                        <span>{location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <i className="ti ti-users text-sm" style={{ color: style.color }} />
                        <span>
                            Sisa kuota:{" "}
                            <strong style={{ color: isOpen ? style.color : "#A32D2D" }}>
                                {sisaKuota} / {quota}
                            </strong>{" "}
                            peserta
                        </span>
                    </div>
                </div>

                <div className="border-t border-slate-100 pt-3 flex gap-2">
                    {isOpen ? (
                        <button
                            className="flex-1 py-2 text-xs font-semibold rounded-lg text-white"
                            style={{ backgroundColor: style.color }}
                        >
                            Daftar Sekarang
                        </button>
                    ) : (
                        <button
                            disabled
                            className="flex-1 py-2 text-xs font-medium rounded-lg bg-slate-100 text-slate-400 cursor-not-allowed"
                        >
                            Pendaftaran Ditutup
                        </button>
                    )}
                    <button className="px-3 py-2 text-xs rounded-lg border border-slate-200 text-slate-500">
                        <i className="ti ti-bookmark text-sm" />
                    </button>
                </div>
            </div>
        </div>
    );
}