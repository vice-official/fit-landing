import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="text-center max-w-3xl mx-auto space-y-6 py-12">
            <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent"
            >
                Твой персональный тренинг и КБЖУ в одном месте
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-lg text-slate-400 max-w-xl mx-auto"
            >
                Рассчитай индивидуальную норму калорий под свой вес и получи автоматически сгенерированный тренировочный сплит на неделю.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="pt-4"
            >
                <a href="#calculator" className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 font-semibold text-white shadow transition hover:bg-blue-500">
                    Начать расчет
                </a>
            </motion.div>
        </section>
    );
}