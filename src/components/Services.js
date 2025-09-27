import React, { useContext } from 'react';
import { FaCouch, FaDraftingCompass, FaPaintRoller } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';

const services = [
  { id: 1, icon: <FaCouch size={28} />, title: 'Residential Design', desc: 'Complete home interiors and styling.' },
  { id: 2, icon: <FaDraftingCompass size={28} />, title: 'Space Planning', desc: 'Smart layouts for comfort & flow.' },
  { id: 3, icon: <FaPaintRoller size={28} />, title: 'Renovations', desc: 'Project management from demo to finish.' },
];

export default function Services() {
  const { theme } = useContext(ThemeContext);

  return (
    <section
      id="services"
      className={`py-6 ${theme === 'dark' ? 'bg-black text-white' : 'bg-light text-dark'}`}
    >
      <div className="container">
        {/* Heading with extra top margin */}
        <h2
          className="text-center fw-bold mb-4 mt-5"
          style={{
            color: theme === 'dark' ? '#f5f5f5' : '#212529',
          }}
        >
          Our Services
        </h2>

        {/* Service Cards */}
        <div className="row g-4">
          {services.map((s) => (
            <div className="col-md-4" key={s.id}>
              <div
                className={`card service-card h-100 border-0 shadow-sm text-center p-4 
                  ${theme === 'dark' ? 'bg-black text-white border border-light' : 'bg-white text-dark'}`}
              >
                <div className="icon mb-3">{s.icon}</div>
                <h5>{s.title}</h5>
                <p className={theme === 'dark' ? 'text-white-50' : 'text-muted'}>
                  {s.desc}
                </p>
                <a href="#contact" className="stretched-link" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
