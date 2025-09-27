import React from 'react';
import { Carousel } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa';

const items = [
  { 
    id: 1, 
    text: 'Transformed our living room into a warm sanctuary — superb taste!', 
    name: 'Asha R.', 
    img: '/images/clients/asha.jpg',   
    rating: 5 
  },
  { 
    id: 2, 
    text: 'On time, on budget, and the result is stunning.', 
    name: 'Rohit K.', 
    img: '/images/clients/rohit.jpeg', 
    rating: 4 
  },
  { 
    id: 3, 
    text: 'Incredible attention to detail and communication.', 
    name: 'Simran T.', 
    img: '/images/clients/simran.jpg', 
    rating: 5 
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-6 bg-light">
      <div className="container">
        {/* Heading with bold + top margin */}
        <h2 className="text-center mt-5 mb-5 fw-bold">What Clients Say</h2>

        <Carousel indicators={false} pause={false} interval={5000} className="testimonial-carousel">
          {items.map((it) => (
            <Carousel.Item key={it.id}>
              <div className="d-flex flex-column align-items-center text-center p-4">
                
                {/* Client Photo */}
                <img
                  src={it.img}
                  alt={it.name}
                  className="rounded-circle mb-3"
                  style={{
                    width: '120px',     // Increased circle size
                    height: '120px',
                    objectFit: 'cover',
                    border: '4px solid #fff',   // Optional white border
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)' // Optional shadow
                  }}
                />

                {/* Review Text */}
                <p className="mb-3 lead">“{it.text}”</p>
                
                {/* Star Rating */}
                <div className="mb-2">
                  {Array.from({ length: it.rating }).map((_, i) => (
                    <FaStar key={i} color="#FFD700" size={18} />
                  ))}
                </div>

                {/* Client Name */}
                <strong>{it.name}</strong>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
