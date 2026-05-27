import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Gender, Goal, Kbju } from '../types';

interface CalculatorProps {
    onCalculate: (days: number, weight: number, height: number) => void;
}

export default function Calculator({ onCalculate }: CalculatorProps) {
    const [gender, setGender] = useState<Gender>('male');
    const [goal, setGoal] = useState<Goal>('maintain');
    const [age, setAge] = useState<string>('25');
    const [weight, setWeight] = useState<string>('75');
    const [height, setHeight] = useState<string>('180');
    const [days, setDays] = useState<string>('3');
    const [results, setResults] = useState<Kbju | null>(null);

    const calculateKbju = (e: React.FormEvent) => {
        e.preventDefault();
        const w = parseFloat(weight);
        const h = parseFloat(height);
        const a = parseFloat(age);
        const d = parseInt(days);

        if (isNaN(w) || isNaN(h) || isNaN(a) || isNaN(d)) return;

        let act = 1.375;
        if (d <= 2) act = 1.2;
        else if (d <= 4) act = 1.375;
        else if (d === 5) act = 1.55;
        else act = 1.725;

        let bmr = 10 * w + 6.25 * h - 5 * a;
        bmr = gender === 'male' ? bmr + 5 : bmr - 161;

        let kcal = bmr * act;
        if (goal === 'loss') kcal -= 400;
        if (goal === 'gain') kcal += 400;
        kcal = Math.round(kcal);

        let pProt = 0.30;
        let pFat = 0.30;
        let pCarb = 0.40;

        if (goal === 'loss') {
            pProt = gender === 'male' ? 0.35 : 0.32;
            pFat = gender === 'male' ? 0.25 : 0.28;
            pCarb = 1 - (pProt + pFat);
        } else if (goal === 'gain') {
            pProt = 0.25;
            pFat = 0.25;
            pCarb = 0.50;
        } else {
            pProt = 0.25;
            pFat = gender === 'female' ? 0.32 : 0.30;
            pCarb = 1 - (pProt + pFat);
        }

        const protein = Math.round((kcal * pProt) / 4);
        const fat = Math.round((kcal * pFat) / 9);
        const carbs = Math.round((kcal * pCarb) / 4);

        setResults({ kcal, protein, fat, carbs });
        onCalculate(d, w, h);

        setTimeout(() => {
            document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    };

    return (
        <section id="calculator" className="scroll-mt-20">
            <style>{`
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type="number"] {
          -moz-appearance: textfield;
        }
      `}</style>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-slate-950 border border-slate-800 rounded-3xl p-6 md:p-10 max-w-4xl mx-auto shadow-2xl"
            >
                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Индивидуальный расчет КБЖУ</h2>

                <form onSubmit={calculateKbju} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-400">Пол</label>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setGender('male')}
                                className={`flex items-center justify-center h-11 border rounded-xl transition font-medium ${gender === 'male' ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-slate-700 bg-slate-900/50 text-slate-400'}`}
                            >
                                Мужской
                            </button>
                            <button
                                type="button"
                                onClick={() => setGender('female')}
                                className={`flex items-center justify-center h-11 border rounded-xl transition font-medium ${gender === 'female' ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-slate-700 bg-slate-900/50 text-slate-400'}`}
                            >
                                Женский
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-400">Цель</label>
                        <select
                            value={goal}
                            onChange={(e) => setGoal(e.target.value as Goal)}
                            className="w-full h-11 px-3 bg-slate-900 border border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-slate-200"
                        >
                            <option value="loss">Похудение</option>
                            <option value="maintain">Поддержание веса</option>
                            <option value="gain">Набор массы</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-4 gap-4 md:col-span-2">
                        <div className="space-y-2 col-span-1">
                            <label className="text-sm font-medium text-slate-400">Возраст</label>
                            <input
                                type="number"
                                min="15"
                                max="99"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                required
                                className="w-full h-11 px-3 bg-slate-900 border border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white text-center"
                            />
                        </div>
                        <div className="space-y-2 col-span-1">
                            <label className="text-sm font-medium text-slate-400">Вес (кг)</label>
                            <input
                                type="number"
                                min="40"
                                max="200"
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                                required
                                className="w-full h-11 px-3 bg-slate-900 border border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white text-center"
                            />
                        </div>
                        <div className="space-y-2 col-span-1">
                            <label className="text-sm font-medium text-slate-400">Рост (см)</label>
                            <input
                                type="number"
                                min="150"
                                max="220"
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}
                                required
                                className="w-full h-11 px-3 bg-slate-900 border border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white text-center"
                            />
                        </div>
                        <div className="space-y-2 col-span-1">
                            <label className="text-sm font-medium text-slate-400">Дней/нед</label>
                            <input
                                type="number"
                                min="1"
                                max="7"
                                value={days}
                                onChange={(e) => setDays(e.target.value)}
                                required
                                className="w-full h-11 px-3 bg-slate-900 border border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white text-center"
                            />
                        </div>
                    </div>

                    <div className="md:col-span-2 pt-4">
                        <button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow transition">
                            Рассчитать результат
                        </button>
                    </div>
                </form>

                <AnimatePresence>
                    {results && (
                        <motion.div
                            id="results-block"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4 }}
                            className="mt-10 pt-10 border-t border-slate-800 space-y-6 overflow-hidden"
                        >
                            <h3 className="text-xl font-bold text-center">Ваша суточная норма:</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-slate-900 p-4 border border-slate-800 rounded-2xl text-center">
                                    <div className="text-sm text-slate-400 font-medium mb-1">Калории</div>
                                    <div className="text-2xl font-extrabold text-blue-400">{results.kcal}</div>
                                    <div className="text-xs text-slate-500 mt-1">ккал</div>
                                </div>
                                <div className="bg-slate-900 p-4 border border-slate-800 rounded-2xl text-center">
                                    <div className="text-sm text-slate-400 font-medium mb-1">Белки</div>
                                    <div className="text-2xl font-extrabold text-emerald-400">{results.protein}</div>
                                    <div className="text-xs text-slate-500 mt-1">грамм</div>
                                </div>
                                <div className="bg-slate-900 p-4 border border-slate-800 rounded-2xl text-center">
                                    <div className="text-sm text-slate-400 font-medium mb-1">Жиры</div>
                                    <div className="text-2xl font-extrabold text-amber-400">{results.fat}</div>
                                    <div className="text-xs text-slate-500 mt-1">грамм</div>
                                </div>
                                <div className="bg-slate-900 p-4 border border-slate-800 rounded-2xl text-center">
                                    <div className="text-sm text-slate-400 font-medium mb-1">Углеводы</div>
                                    <div className="text-2xl font-extrabold text-purple-400">{results.carbs}</div>
                                    <div className="text-xs text-slate-500 mt-1">грамм</div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </section>
    );
}