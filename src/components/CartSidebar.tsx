import { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { getCategoryInfo } from '../data/builderData';
import { motion, AnimatePresence } from 'framer-motion';
import CheckoutPage from '../pages/CheckoutPage';

export default function CartSidebar() {
    const { state, dispatch, cartTotal, cartCount } = useOrder();
    const { cart, isCartOpen } = state;
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    return (
        <>
            {/* Urban Dark Backdrop Blur */}
            <AnimatePresence>
                {isCartOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#000000]/70 backdrop-blur-sm z-50 cursor-pointer"
                        onClick={() => dispatch({ type: 'TOGGLE_CART' })}
                    />
                )}
            </AnimatePresence>

            <div
                className={`
          fixed top-0 right-0 z-[100]
          h-screen w-full sm:w-[400px] lg:w-[450px]
          overflow-hidden flex flex-col
          bg-[#18181b]
          border-l border-zinc-800
          shadow-[-20px_0_50px_rgba(0,0,0,0.5)]
          transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.2,1)]
          ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
            >
                {/* Header */}
                <div className="px-8 py-8 border-b border-zinc-800 shrink-0 relative bg-[#18181b] z-20">
                    <h2 className="font-heading text-5xl tracking-wide text-white">VOTRE PANIER</h2>
                    <div className="flex items-center justify-between mt-2">
                        <p className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em]">
                            {cartCount} ARTICLE{cartCount > 1 ? 'S' : ''}
                        </p>
                        {cart.length > 0 && (
                            <button
                                onClick={() => dispatch({ type: 'CLEAR_CART' })}
                                title="Vider le panier"
                                className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 hover:text-red-500 transition-colors"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Vider
                            </button>
                        )}
                    </div>

                    <button
                        onClick={() => dispatch({ type: 'TOGGLE_CART' })}
                        className="absolute top-8 right-6 w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Scrollable Items */}
                <div className="flex-1 overflow-y-auto bg-[#111111]">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center p-8">
                            <div className="w-24 h-24 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6">
                                <svg className="w-10 h-10 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                            </div>
                            <p className="font-heading text-4xl text-zinc-600">PANIER VIDE</p>
                            <p className="text-zinc-500 text-sm mt-3">Commencez à composer votre repas</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-zinc-800">
                            <AnimatePresence mode="popLayout">
                                {cart.map((meal) => {
                                    const catInfo = getCategoryInfo(meal.item.category);
                                    return (
                                        <motion.div
                                            key={meal.id}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 24 }}
                                            className="p-6 bg-[#18181b]"
                                        >
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="flex-1 min-w-0 pr-2">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xl sm:text-2xl drop-shadow-md shrink-0">{catInfo?.emoji}</span>
                                                        <h4 className="font-heading text-xl sm:text-2xl text-white truncate leading-none mt-1">
                                                            {meal.item.name}
                                                        </h4>
                                                    </div>
                                                    {meal.isMenu && (
                                                        <span className="inline-block mt-3 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white bg-red-600 rounded">
                                                            FORMULE MENU
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-right shrink-0">
                                                    <span className="font-heading text-3xl text-red-500">
                                                        {(meal.totalPrice * meal.quantity).toFixed(2)}€
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="space-y-2 mb-6 text-[11px] font-bold text-zinc-400 uppercase tracking-widest pl-10">
                                                {meal.supplements.length > 0 && (
                                                    <p className="leading-relaxed">
                                                        <span className="text-red-500 mr-2">+</span>
                                                        {meal.supplements.map(s => s.name).join(', ')}
                                                    </p>
                                                )}
                                                {meal.drink && (
                                                    <p>
                                                        <span className="text-blue-500 mr-2">+</span>
                                                        {meal.drink.name}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex items-center justify-between pt-4 border-t border-zinc-800 pl-10">
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: meal.id, delta: -1 } })}
                                                        className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                        </svg>
                                                    </button>
                                                    <span className="font-heading text-2xl w-6 text-center text-white">{meal.quantity}</span>
                                                    <button
                                                        onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: meal.id, delta: 1 } })}
                                                        className="w-8 h-8 rounded-full border border-red-500/30 bg-red-500/10 flex items-center justify-center hover:bg-red-500 hover:text-white text-red-500 transition-colors"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                        </svg>
                                                    </button>
                                                </div>

                                                <button
                                                    onClick={() => dispatch({ type: 'EDIT_MEAL', payload: meal.id })}
                                                    className="text-[10px] uppercase font-bold tracking-[0.2em] text-red-500 hover:text-red-400 transition-colors"
                                                >
                                                    MODIFIER
                                                </button>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>
                    )}
                </div>

                {/* Footer actions */}
                {cart.length > 0 && (
                    <div className="px-8 py-8 border-t border-zinc-800 shrink-0 bg-[#18181b] z-20">
                        <div className="flex justify-between items-end mb-6">
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-1">Total à payer</span>
                            <span className="font-heading text-6xl tracking-wide text-white">
                                {cartTotal.toFixed(2)}€
                            </span>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                                dispatch({ type: 'TOGGLE_CART' });
                                setIsCheckoutOpen(true);
                            }}
                            className="btn-red w-full flex items-center justify-center gap-3 py-4 text-2xl"
                        >
                            COMMANDER
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </motion.button>
                    </div>
                )}
            </div>

            {/* Checkout overlay */}
            <AnimatePresence>
                {isCheckoutOpen && (
                    <CheckoutPage onBack={() => setIsCheckoutOpen(false)} />
                )}
            </AnimatePresence>
        </>
    );
}
