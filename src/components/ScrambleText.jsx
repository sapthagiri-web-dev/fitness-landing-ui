import React from 'react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useTextScramble } from '../hooks/useTextScramble';

/**
 * ScrambleText — renders text that scrambles through characters
 * when it enters the viewport (or on mount for the Hero).
 */
const ScrambleText = ({
	text,
	className = '',
	as: Tag = 'span',
	delay = 0
}) => {
	const ref = useRef(null);
	const inView = useInView(ref, { once: true, margin: '-60px' });
	const display = useTextScramble(text, inView);

	return (
		<Tag
			ref={ref}
			className={className}
			style={{ fontVariantNumeric: 'tabular-nums' }}
		>
			{display}
		</Tag>
	);
};

export default ScrambleText;
