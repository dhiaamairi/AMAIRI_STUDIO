import { categories, menuItems } from '../data/builderData';
import { useOrder } from '../context/OrderContext';
import { motion, type Variants } from 'framer-motion';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 400,
            damping: 30
        }
    }
};

export default function CategorySelector() {
    const { dispatch } = useOrder();

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-8"
        >
            <div className="flex justify-between items-end border-b border-zinc-800 pb-4">
                <h2 className="font-heading text-4xl sm:text-5xl tracking-wide uppercase text-white">Que voulez-vous manger ?</h2>
                <span className="font-bold text-red-500 uppercase tracking-widest text-xs">{categories.length} Catégories</span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((cat) => {
                    const count = menuItems.filter(i => i.category === cat.id).length;
                    return (
                        <motion.button
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            key={cat.id}
                            onClick={() => dispatch({ type: 'SELECT_CATEGORY', payload: cat.id })}
                            className="group flex flex-col items-center justify-center p-8 bg-[#18181b] border border-zinc-800 rounded-2xl hover:border-red-600 hover:shadow-[0_0_30px_rgba(220,38,38,0.2)] transition-all cursor-pointer relative overflow-hidden"
                        >
                            <div className="text-6xl mb-6 transform group-hover:-translate-y-2 group-hover:scale-110 transition-transform duration-300">
                                {cat.emoji}
                            </div>

                            <div className="text-center relative z-10 w-full">
                                <h3 className="font-heading text-2xl sm:text-3xl tracking-wider text-white group-hover:text-red-500 transition-colors uppercase">
                                    {cat.name}
                                </h3>
                                <div className="h-px w-12 bg-zinc-700 mx-auto my-3 group-hover:bg-red-500/50 transition-colors" />
                                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] group-hover:text-zinc-400">
                                    {count} ARTICLES
                                </p>
                            </div>

                            {/* Glossy overlay effect for depth */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </motion.button>
                    );
                })}
            </div>
        </motion.div>
    );
}
