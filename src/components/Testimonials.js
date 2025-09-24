import React from 'react';
import { Carousel } from 'react-bootstrap';


const items = [
{ id: 1, text: 'Transformed our living room into a warm sanctuary — superb taste!', name: 'Asha R.' },
{ id: 2, text: 'On time, on budget, and the result is stunning.', name: 'Rohit K.' },
{ id: 3, text: 'Incredible attention to detail and communication.', name: 'Simran T.' },
];


export default function Testimonials() {
return (
<section id="testimonials" className="py-6 bg-light">
<div className="container">
<h2 className="text-center mb-4">What clients say</h2>
<Carousel indicators={false} pause={false} interval={5000} className="testimonial-carousel">
{items.map((it) => (
<Carousel.Item key={it.id}>
<div className="d-flex flex-column align-items-center text-center p-4">
<p className="mb-3 lead">“{it.text}”</p>
<strong>{it.name}</strong>
</div>
</Carousel.Item>
))}
</Carousel>
</div>
</section>
);
}