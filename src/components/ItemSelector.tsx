import type { MenuItem } from '../data/builderData';
import { useOrder } from '../context/OrderContext';
import { getItemsByCategory, getCategoryInfo } from '../data/builderData';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const listVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.08 }
    }
};

const cardVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export default function ItemSelector() {
    const { state, dispatch } = useOrder();
    const { selectedCategory } = state.builder;

    if (!selectedCategory) return null;

    const items = getItemsByCategory(selectedCategory);
    const catInfo = getCategoryInfo(selectedCategory);

    const groups = items.reduce((acc, item) => {
        if (!acc[item.subcategory]) acc[item.subcategory] = [];
        acc[item.subcategory].push(item);
        return acc;
    }, {} as Record<string, MenuItem[]>);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-10"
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
                    <p className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] mb-1">NOTRE SÉLECTION DE</p>
                    <h2 className="font-heading text-4xl sm:text-5xl tracking-wide uppercase text-white">
                        {catInfo?.name}
                    </h2>
                </div>
            </div>

            <motion.div
                variants={listVariants}
                initial="hidden"
                animate="show"
                className="space-y-16"
            >
                {Object.entries(groups).map(([subcategory, groupItems]) => (
                    <div key={subcategory} className="space-y-6">
                        {Object.keys(groups).length > 1 && (
                            <h3 className="font-heading text-2xl sm:text-3xl tracking-wider text-white opacity-90 pl-4 border-l-4 border-red-600">
                                {subcategory}
                            </h3>
                        )}

                        <div className="grid gap-4">
                            {groupItems.map((item) => (
                                <ItemCard key={item.id} item={item} />
                            ))}
                        </div>
                    </div>
                ))}
            </motion.div>
        </motion.div>
    );
}

function ItemCard({ item }: { item: MenuItem }) {
    const { dispatch } = useOrder();
    const price = item.price ?? item.menuPrice ?? 0;

    return (
        <motion.button
            variants={cardVariants}
            whileHover={{ scale: 1.01, x: 10 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => dispatch({ type: 'SELECT_ITEM', payload: item })}
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 sm:p-8 bg-[#18181b] border border-zinc-800 rounded-2xl hover:border-red-600 hover:shadow-[0_10px_40px_rgba(220,38,38,0.15)] text-left w-full transition-all relative overflow-hidden"
        >
            <div className="flex-1 min-w-0 pr-4 relative z-10">
                <div className="flex items-baseline gap-4 flex-wrap mb-4">
                    <h4 className="font-heading text-2xl sm:text-3xl tracking-wide uppercase text-white group-hover:text-red-500 transition-colors flex items-center gap-3">
                        {item.emoji && <span className="text-3xl drop-shadow-md">{item.emoji}</span>}
                        <span>{item.name}</span>
                    </h4>
                    {item.isNew && (
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white bg-blue-600 px-3 py-1.5 rounded-full">
                            NOUVEAU
                        </span>
                    )}
                    {item.isPopular && (
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.6)] px-3 py-1.5 rounded-full">
                            POPULAIRE
                        </span>
                    )}
                </div>

                <p className="text-zinc-400 text-sm font-medium leading-relaxed max-w-2xl">{item.ingredients}</p>

                {item.notes && (
                    <p className="text-red-400/80 text-[10px] mt-4 uppercase font-bold tracking-[0.15em]">
                        ■ {item.notes}
                    </p>
                )}
            </div>

            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 shrink-0 relative z-10">
                <div className="text-right">
                    <span className="font-heading text-3xl sm:text-4xl text-white group-hover:text-red-500 transition-colors">
                        {price.toFixed(2)}€
                    </span>
                    {item.menuPrice && item.price && (
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mt-2">
                            Menu complet
                        </p>
                    )}
                </div>

                <div className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white text-zinc-400 transition-colors shadow-lg">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                </div>
            </div>
        </motion.button>
    );
}
