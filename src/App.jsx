import React, { useState } from 'react';
import { ReactLenis } from '@studio-freight/react-lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import PopOut from './components/PopOut';
import Stats from './components/Stats';
import Programs from './components/Programs';
import Transformation from './components/Transformation';
import WorkoutsSwipe from './components/WorkoutsSwipe';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import IntroBlast from './components/IntroBlast';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import WhatsApp from './components/WhatsApp';

function App() {
	const [introDone, setIntroDone] = useState(false);

	return (
		<>
			<CustomCursor />
			<ScrollProgress />
			<WhatsApp />
			{!introDone && <IntroBlast onComplete={() => setIntroDone(true)} />}
			<ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothTouch: true }}>
				<div className="noise-overlay"></div>
				<Navbar />
				<main>
					<Hero />
					<Stats />
					<About />
					<PopOut />
					<Programs />
					<Transformation />
					<WorkoutsSwipe />
					<Trainers />
					<Testimonials />
					<Pricing />
				</main>
				<Footer />
			</ReactLenis>
		</>
	);
}

export default App;
