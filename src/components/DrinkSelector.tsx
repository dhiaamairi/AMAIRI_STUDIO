import { useOrder } from '../context/OrderContext';
import { drinks } from '../data/builderData';
import { motion } from 'framer-motion';

const listVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.05 }
    }
};

const itemVariants: import('framer-motion').Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function DrinkSelector() {
    const { state, dispatch } = useOrder();
    const { selectedDrink, isMenu } = state.builder;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-12 pb-32"
        >
            <div className="flex items-center gap-6 border-b border-zinc-800 pb-6 mb-10">
                <button
                    onClick={() => dispatch({ type: 'BACK_STEP' })}
                    className="w-14 h-14 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 hover:border-zinc-600 transition-colors active:scale-90 text-zinc-400 hover:text-white"
                    aria-label="Retour"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                </button>
                <div>
                    <p className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] mb-1">
                        {isMenu ? 'BOISSON INCLUSE DANS LE MENU' : 'POUR ACCOMPAGNER'}
                    </p>
                    <h2 className="font-heading text-4xl sm:text-5xl tracking-wide uppercase text-white">Boissons</h2>
                </div>
            </div>

            <motion.div
                variants={listVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
            >
                {drinks.map((drink) => {
                    const isSelected = selectedDrink?.id === drink.id;
                    return (
                        <motion.button
                            variants={itemVariants}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            key={drink.id}
                            onClick={() =>
                                dispatch({
                                    type: 'SELECT_DRINK',
                                    payload: isSelected ? null : drink,
                                })
                            }
                            className={`group relative flex flex-col items-center justify-center gap-2 p-8 rounded-2xl border transition-all cursor-pointer text-center
                ${isSelected
                                    ? 'bg-zinc-800 border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.2)] text-white'
                                    : 'bg-[#18181b] border-zinc-800 hover:border-zinc-600 text-zinc-300 hover:text-white'
                                }`}
                        >
                            <div className={`w-8 h-8 absolute top-4 right-4 rounded-full border flex items-center justify-center transition-all duration-300 shadow-xl
                                ${isSelected ? 'border-red-500 bg-red-600 scale-110 shadow-[0_0_15px_rgba(220,38,38,0.4)]' : 'border-zinc-700 bg-zinc-800 group-hover:border-zinc-500'}`}
                            >
                                {isSelected ? (
                                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    <svg className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                )}
                            </div>

                            {drink.emoji && (
                                <span className="text-5xl mb-2 drop-shadow-xl scale-110 group-hover:scale-125 transition-transform duration-300">
                                    {drink.emoji}
                                </span>
                            )}

                            <span className="font-heading text-xl sm:text-2xl uppercase tracking-wide mt-2">
                                {drink.name}
                            </span>

                            <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isSelected ? 'text-red-400' : 'text-zinc-500'}`}>
                                {isMenu && (drink.name.includes('33cl') || drink.name.includes('50cl') || drink.name.includes('Oasis'))
                                    ? 'INCLUS'
                                    : `${drink.price?.toFixed(2)}€`}
                            </span>
                        </motion.button>
                    );
                })}
            </motion.div>

            {/* Responsive Action Footer */}
            <div className="sticky bottom-0 -mx-6 md:-mx-12 lg:-mx-16 px-6 md:px-12 lg:px-16 pb-6 pt-4 mt-8 bg-[#09090b]/95 backdrop-blur-xl border-t border-zinc-800 z-40">
                <div className="flex items-center justify-end gap-4">
                    <button
                        onClick={() => {
                            dispatch({ type: 'SELECT_DRINK', payload: null });
                            dispatch({ type: 'ADD_TO_CART' });
                        }}
                        className="px-6 py-3 text-xs tracking-widest uppercase font-bold text-zinc-500 hover:text-white transition-colors"
                    >
                        PASSER
                    </button>

                    <button
                        onClick={() => dispatch({ type: 'ADD_TO_CART' })}
                        className="btn-red px-8 py-4 text-lg sm:text-xl shadow-[0_10px_30px_rgba(220,38,38,0.3)] hover:shadow-[0_10px_40px_rgba(220,38,38,0.5)] transition-shadow"
                    >
                        AJOUTER AU PANIER
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
