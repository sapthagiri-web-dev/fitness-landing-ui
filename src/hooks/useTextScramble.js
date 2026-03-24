import { useEffect, useRef, useState } from 'react';

const CHARS =
	'アイウエオカキクケコサシスセソタチツテトナニヌネノABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';

/**
 * useTextScramble — scrambles text characters until it resolves to the real word.
 * @param {string} text - The final text to resolve to
 * @param {boolean} trigger - When true, starts the animation
 */
export function useTextScramble(text, trigger = true) {
	const [display, setDisplay] = useState(text);
	const frameRef = useRef(null);

	useEffect(() => {
		if (!trigger) return;

		let frame = 0;
		const totalFrames = 28;
		const chars = text.split('');

		const animate = () => {
			const progress = frame / totalFrames;
			const resolved = Math.floor(progress * chars.length);

			const newText = chars
				.map((char, i) => {
					if (char === ' ') return ' ';
					if (i < resolved) return char;
					return CHARS[Math.floor(Math.random() * CHARS.length)];
				})
				.join('');

			setDisplay(newText);
			frame++;

			if (frame <= totalFrames) {
				frameRef.current = requestAnimationFrame(animate);
			} else {
				setDisplay(text);
			}
		};

		frameRef.current = requestAnimationFrame(animate);
		return () => cancelAnimationFrame(frameRef.current);
	}, [text, trigger]);

	return display;
}
