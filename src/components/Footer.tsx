export default function Footer() {
    return (
        <footer className="border-t border-slate-800 bg-slate-950 mt-24 py-8">
            <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
                <div>&copy; 2026 Разработано специально для учебного проекта.</div>
                <div className="flex gap-4">
                    <span>Студенты: Даниил Топыркин & Артём Алтунян</span>
                </div>
            </div>
        </footer>
    );
}