import React, { useState } from 'react';
import { ReactLenis } from '@studio-freight/react-lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import PopOut from './components/PopOut';
import Programs from './components/Programs';
import Transformation from './components/Transformation';
import VideoReel from './components/VideoReel';
import WorkoutsSwipe from './components/WorkoutsSwipe';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import EmailCTA from './components/EmailCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import IntroBlast from './components/IntroBlast';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import WhatsApp from './components/WhatsApp';
import BackToTop from './components/BackToTop';

function App() {
	const [introDone, setIntroDone] = useState(false);

	return (
		<>
			<CustomCursor />
			<ScrollProgress />
			<WhatsApp />
			<BackToTop />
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
					<VideoReel />
					<WorkoutsSwipe />
					<Trainers />
					<Testimonials />
					<Pricing />
					<FAQ />
					<EmailCTA />
					<Contact />
				</main>
				<Footer />
			</ReactLenis>
		</>
	);
}

export default App;
