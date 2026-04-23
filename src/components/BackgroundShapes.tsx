import { motion } from 'framer-motion';

export default function BackgroundShapes() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {/* Deep radial red glow from top left */}
            <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-red-900/10 blur-[120px]" />

            {/* Deep radial red glow from bottom right */}
            <div className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] rounded-full bg-red-900/5 blur-[150px]" />

            {/* Subtle concentric dashed circles matching the website's background texture */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2"
            >
                <div className="relative w-[800px] h-[800px]">
                    <div className="absolute inset-0 rounded-full border-[1px] border-dashed border-red-500" />
                    <div className="absolute inset-8 rounded-full border-[1px] border-dashed border-red-500/50" />
                    <div className="absolute inset-16 rounded-full border-[1px] border-solid border-red-500/20" />
                </div>
            </motion.div>
        </div>
    );
}
