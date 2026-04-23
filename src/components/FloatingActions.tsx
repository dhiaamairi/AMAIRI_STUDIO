import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { useNavigate, useLocation } from 'react-router-dom';

export default function FloatingActions() {
    const { state, dispatch, cartCount } = useOrder();
    const { isCartOpen } = state;
    const navigate = useNavigate();
    const location = useLocation();

    const isBuilderPage = location.pathname === '/commander';

    return (
        <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-4 items-center">
            {/* Direct Order Button (Talab) */}
            {!isBuilderPage && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    whileHover={{ scale: 1.1, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => navigate('/commander')}
                    className="group relative w-14 h-14 sm:w-16 sm:h-16 bg-white text-black rounded-full flex items-center justify-center shadow-[0_10px_40px_rgba(255,255,255,0.2)] border border-white/20 transition-all duration-300"
                >
                    <div className="absolute inset-0 rounded-full bg-white opacity-20 animate-ping pointer-events-none" />
                    <UtensilsCrossed size={24} className="group-hover:text-primary transition-colors" />
                    
                    {/* Tooltip */}
                    <span className="absolute right-full mr-4 px-3 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all border border-white/10 pointer-events-none whitespace-nowrap">
                        Commander
                    </span>
                </motion.button>
            )}

            {/* Shopping Cart Button (Salla) */}
            <AnimatePresence>
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    whileHover={{ scale: 1.1, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => dispatch({ type: 'TOGGLE_CART' })}
                    className={`group relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-[0_10px_40px_rgba(193,18,31,0.4)] transition-all duration-300 border border-primary/20 ${
                        isCartOpen ? 'bg-white text-primary' : 'bg-primary text-white'
                    }`}
                >
                    <ShoppingBag size={24} />
                    
                    {/* Item Count Badge */}
                    <AnimatePresence>
                        {cartCount > 0 && (
                            <motion.span
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className="absolute -top-1 -right-1 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-primary text-[10px] sm:text-xs font-black flex items-center justify-center border-2 border-primary shadow-lg"
                            >
                                {cartCount}
                            </motion.span>
                        )}
                    </AnimatePresence>

                    {/* Tooltip */}
                    <span className="absolute right-full mr-4 px-3 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all border border-white/10 pointer-events-none whitespace-nowrap">
                        Panier
                    </span>
                </motion.button>
            </AnimatePresence>
        </div>
    );
}
