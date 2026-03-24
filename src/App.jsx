import React, { useState } from 'react';
import { ReactLenis } from '@studio-freight/react-lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import PopOut from './components/PopOut';
import Programs from './components/Programs';
import WorkoutsSwipe from './components/WorkoutsSwipe';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import IntroBlast from './components/IntroBlast';

function App() {
	const [introDone, setIntroDone] = useState(false);

	return (
		<>
			{!introDone && <IntroBlast onComplete={() => setIntroDone(true)} />}
			<ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothTouch: true }}>
				<div className="noise-overlay"></div>
				<Navbar />
				<main>
					<Hero />
					<About />
					<PopOut />
					<Programs />
					<WorkoutsSwipe />
					<Trainers />
					<Testimonials />
				</main>
				<Footer />
			</ReactLenis>
		</>
	);
}

export default App;
