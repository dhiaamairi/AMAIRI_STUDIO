import MealBuilder from '../components/MealBuilder';
import UpsellBanner from '../components/UpsellBanner';
import CartSidebar from '../components/CartSidebar';
import FloatingActions from '../components/FloatingActions';
import BackgroundShapes from '../components/BackgroundShapes';
import { useOrder } from '../context/OrderContext';
import { getCategoryInfo } from '../data/builderData';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

function DesktopOrderSummary() {
  const { state } = useOrder();
  const { selectedCategory, selectedItem, selectedSupplements, selectedDrink, isMenu } = state.builder;

  if (!selectedCategory) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-10 text-center opacity-40">
        <svg className="w-20 h-20 mb-8 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <p className="font-heading text-3xl tracking-wider text-zinc-500">SÉLECTIONNEZ UNE CATÉGORIE</p>
      </div>
    );
  }

  const catInfo = getCategoryInfo(selectedCategory);
  const basePrice = isMenu && selectedItem?.menuPrice
    ? selectedItem.menuPrice
    : (selectedItem?.price ?? selectedItem?.menuPrice ?? 0);

  const supplementsTotal = selectedSupplements.reduce((sum, s) => sum + s.price, 0);
  const total = basePrice + supplementsTotal + (selectedDrink && !isMenu ? (selectedDrink.price ?? 0) : 0);

  return (
    <div className="h-full flex flex-col p-8 sm:p-12 relative z-10">
      <div className="border-b border-zinc-800 pb-6 mb-8 mt-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500 mb-3">Aperçu en direct</p>
        <h2 className="font-heading text-5xl tracking-wide text-white">{catInfo?.name}</h2>
      </div>

      <div className="flex-1 overflow-y-auto pr-4">
        <AnimatePresence mode="popLayout">
          {selectedItem ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-heading text-2xl xl:text-3xl tracking-wide text-white leading-none flex-1 truncate">{selectedItem.name}</h3>
                <span className="font-heading text-3xl xl:text-4xl text-red-500 shrink-0">{basePrice.toFixed(2)}€</span>
              </div>

              {isMenu && (
                <div className="inline-block px-3 py-1 bg-red-600 rounded-md">
                  <span className="font-heading tracking-widest text-lg text-white">FORMULE MENU</span>
                </div>
              )}

              {selectedSupplements.length > 0 && (
                <div className="pt-6 border-t border-zinc-800 mt-6">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 mb-4">Ajustements</p>
                  <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                      {selectedSupplements.map(sup => (
                        <motion.div
                          key={sup.id}
                          layout
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                          className="flex justify-between items-center text-sm"
                        >
                          <span className="font-medium text-zinc-300">{sup.name}</span>
                          <span className="font-heading text-xl text-zinc-400">+{sup.price.toFixed(2)}€</span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              <AnimatePresence mode="popLayout">
                {selectedDrink && (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="pt-6 border-t border-zinc-800 mt-6"
                  >
                    <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 mb-4">Boisson</p>
                    <div className="flex justify-between items-center py-3 px-4 bg-zinc-900 rounded-xl border border-zinc-800">
                      <span className="font-bold text-white">{selectedDrink.name}</span>
                      <span className="font-heading text-xl text-red-500">
                        {isMenu ? 'INCLUS' : `+${selectedDrink.price?.toFixed(2)}€`}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="space-y-4 pt-10 opacity-20">
              <div className="h-8 bg-zinc-800 rounded-md w-2/3"></div>
              <div className="h-6 bg-zinc-800 rounded-md w-1/2 mt-4"></div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {selectedItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pt-8 border-t border-zinc-800 mt-auto sticky bottom-0 bg-[#09090b]/90 backdrop-blur-md"
        >
          <div className="flex justify-between items-end">
            <span className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-1">Sous-total</span>
            <span className="font-heading text-6xl text-white tracking-wide">{total.toFixed(2)}€</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function AppContent() {
  const { state } = useOrder();
  const showPreview = state.builder.step >= 1;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#09090b] relative text-zinc-300">
      <BackgroundShapes />

      {/* Top Accent Line */}
      <div className="fixed top-0 left-0 w-full h-1 bg-red-600 z-50"></div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col lg:flex-row min-w-0 pt-1 relative z-10">

        {/* Builder area */}
        <main className="flex-1 p-6 md:p-12 lg:p-16 max-w-5xl mx-auto w-full">
          {/* Back to home */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white text-sm font-medium mb-8 transition-colors group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Accueil
          </Link>
          <MealBuilder />
        </main>

        {/* Desktop Summary Panel */}
        <AnimatePresence>
          {showPreview && (
            <motion.aside
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="hidden lg:block w-[400px] xl:w-[480px] shrink-0 sticky top-0 h-screen border-l border-zinc-800 bg-[#09090b]/80 backdrop-blur-xl overflow-hidden z-20"
            >
              <DesktopOrderSummary />

              <div className="px-8 pb-8 z-30 bg-[#09090b]">
                <UpsellBanner />
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Cart sidebar */}
      <CartSidebar />
      <FloatingActions />
    </div>
  );
}

export default function BuilderPage() {
  return <AppContent />;
}
