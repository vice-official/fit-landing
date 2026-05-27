import { motion } from 'framer-motion';

export default function Header() {
    return (
        <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 shadow-[0_1px_20px_rgba(59,130,246,0.05)]">
            <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-2 group cursor-pointer"
                >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center font-black text-white text-lg tracking-wider shadow-[0_0_15px_rgba(59,130,246,0.3)] group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all">
                        F
                    </div>
                    <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent group-hover:from-blue-400 group-hover:to-emerald-400 transition-all duration-300">
            FIT.PRO
          </span>
                </motion.div>

                <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide text-slate-400">
                    <a href="#calculator" className="relative py-2 hover:text-white transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-blue-500 after:transition-all after:duration-300">
                        Калькулятор
                    </a>
                    <a href="#programs" className="relative py-2 hover:text-white transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-emerald-500 after:transition-all after:duration-300">
                        Программы
                    </a>
                </nav>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <motion.a
                        whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" }}
                        whileTap={{ scale: 0.98 }}
                        href="#calculator"
                        className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all"
                    >
                        Получить программу
                    </motion.a>
                </motion.div>

            </div>
        </header>
    );
}