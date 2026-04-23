import { motion } from 'framer-motion';

const steps = [
    { label: 'Catégorie', num: '01' },
    { label: 'Plat', num: '02' },
    { label: 'Options', num: '03' },
    { label: 'Boisson', num: '04' },
];

interface ProgressBarProps {
    currentStep: number;
    onStepClick: (step: number) => void;
}

export default function ProgressBar({ currentStep, onStepClick }: ProgressBarProps) {
    return (
        <div className="flex w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#111111]">
            {steps.map((step, i) => {
                const isCurrent = i === currentStep;
                const isCompleted = i < currentStep;

                return (
                    <button
                        key={i}
                        onClick={() => isCompleted && onStepClick(i)}
                        disabled={!isCompleted && !isCurrent}
                        className="flex-1 py-4 px-2 relative transition-colors group flex items-center justify-center"
                    >
                        {/* Animated Red active background */}
                        {isCurrent && (
                            <motion.div
                                layoutId="activeStep"
                                className="absolute inset-0 bg-red-600/10 border-b-2 border-red-600"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}

                        <div className={`relative z-10 flex flex-col items-center gap-1 ${isCompleted ? 'cursor-pointer' : 'cursor-default'}`}>
                            <div className="flex items-center gap-2">
                                <span className={`font-heading text-2xl ${isCurrent ? 'text-red-500' : isCompleted ? 'text-zinc-300' : 'text-zinc-700'
                                    }`}>
                                    {step.num}
                                </span>
                                {isCompleted && (
                                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </div>
                            <span className={`text-[9px] font-bold uppercase tracking-[0.2em] hidden sm:block ${isCurrent ? 'text-zinc-300' : isCompleted ? 'text-zinc-500 group-hover:text-zinc-300' : 'text-zinc-700'
                                }`}>
                                {step.label}
                            </span>
                        </div>

                        {/* Separators */}
                        {i !== steps.length - 1 && (
                            <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-zinc-800" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}
