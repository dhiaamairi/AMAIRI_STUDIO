import { useState, useEffect } from 'react';
import { useOrder } from '../context/OrderContext';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressBar from './ProgressBar';
import CategorySelector from './CategorySelector';
import ItemSelector from './ItemSelector';
import SupplementSelector from './SupplementSelector';
import DrinkSelector from './DrinkSelector';

export default function MealBuilder() {
    const { state, dispatch } = useOrder();
    const { step } = state.builder;

    const [prevCartLength, setPrevCartLength] = useState(state.cart.length);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        if (state.cart.length > prevCartLength) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2500);
        }
        setPrevCartLength(state.cart.length);
    }, [state.cart.length, prevCartLength]);

    return (
        <div className="flex flex-col h-full relative">

            {/* Toast notification */}
            <AnimatePresence>
                {showToast && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-zinc-900 border border-zinc-700 text-white px-6 py-4 flex items-center gap-4 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
                    >
                        <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center text-white shrink-0">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <span className="font-bold uppercase tracking-wider text-sm">Ajouté au panier !</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <header className="shrink-0 mb-10 pt-4">
                <h1 className="font-heading text-6xl lg:text-8xl tracking-wide text-white leading-none mb-2">
                    L'ESCALE
                    <br />
                    <span className="text-red-600">DE BERCY</span>
                </h1>
                <p className="font-bold text-zinc-500 uppercase tracking-widest text-xs mt-4 border-t border-zinc-800 pt-4 inline-block">
                    Click &amp; Collect
                </p>
            </header>

            {/* Progress Bar */}
            {step > 0 && (
                <div className="shrink-0 relative z-20 mb-10 pb-2">
                    <ProgressBar
                        currentStep={step}
                        onStepClick={(targetStep) => {
                            dispatch({ type: 'GO_TO_STEP', payload: targetStep });
                        }}
                    />
                </div>
            )}

            {/* Active Step Content — Fluid Crossfade */}
            <div className="flex-1 relative pb-28">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ type: "tween", duration: 0.28, ease: "easeInOut" }}
                        className="h-full"
                    >
                        {step === 0 && <CategorySelector />}
                        {step === 1 && <ItemSelector />}
                        {step === 2 && <SupplementSelector />}
                        {step === 3 && <DrinkSelector />}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
