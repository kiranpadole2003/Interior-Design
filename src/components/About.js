import React from 'react';
import useInView from '../hooks/useInView';


export default function About() {
const [ref, visible] = useInView();


return (
<section id="about" className="py-6">
<div className="container">
<div className="row align-items-center">
<div className="col-md-6 mb-4 mb-md-0" ref={ref}>
<div className={`fade-in ${visible ? 'show' : ''}`}>
<h2>About Us</h2>
<p className="lead">We create curated interiors focusing on balance, function, and timeless aesthetics. From single-room refreshes to full home renovations — we bring your vision to life.</p>
<ul>
<li>Personalized design consultations</li>
<li>Sourcing & project management</li>
<li>Sustainable and budgeted solutions</li>
</ul>
</div>
</div>
<div className="col-md-6">
<div className={`about-img-wrapper ${visible ? 'show' : ''}`}>
<img src="/images/about-sample.webp" alt="About" className="img-fluid rounded shadow-sm" loading="lazy" />
</div>
</div>
</div>
</div>
</section>
);
}