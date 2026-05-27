import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import Programs from './components/Programs';
import Footer from './components/Footer';

export default function App() {
    const [selectedDays, setSelectedDays] = useState<number>(3);
    const [userWeight, setUserWeight] = useState<number>(75);
    const [userHeight, setUserHeight] = useState<number>(180);

    const handleCalculate = (days: number, weight: number, height: number) => {
        setSelectedDays(days);
        setUserWeight(weight);
        setUserHeight(height);
    };

    return (
        <div className="bg-slate-900 text-slate-100 font-sans antialiased min-h-screen">
            <Header />
            <main className="max-w-6xl mx-auto px-4 py-12 space-y-24">
                <Hero />
                <Calculator onCalculate={handleCalculate} />
                <Programs
                    selectedDays={selectedDays}
                    weight={userWeight}
                    height={userHeight}
                />
            </main>
            <Footer />
        </div>
    );
}