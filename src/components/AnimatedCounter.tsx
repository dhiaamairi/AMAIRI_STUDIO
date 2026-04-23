import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

export default function AnimatedCounter({
    value,
    prefix = '',
    suffix = '',
    decimals = 2,
    className = ''
}: {
    value: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
    className?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);

    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, {
        stiffness: 100,
        damping: 20,
        restDelta: 0.001
    });

    useEffect(() => {
        motionValue.set(value);
    }, [value, motionValue]);

    useEffect(() => {
        return springValue.on('change', (latest) => {
            if (ref.current) {
                ref.current.textContent = `${prefix}${latest.toFixed(decimals)}${suffix}`;
            }
        });
    }, [springValue, prefix, suffix, decimals]);

    return <span ref={ref} className={className} />;
}
