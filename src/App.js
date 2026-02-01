import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const ParticleBackground = ({ theme }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speedFactor = Math.random() * 0.5 + 0.2;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }

      update() {
        let dx = mousePosition.x - this.x;
        let dy = mousePosition.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance === 0) distance = 1;

        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        const maxDistance = 100;

        if (distance < maxDistance) {
          this.x -= forceDirectionX * this.density;
          this.y -= forceDirectionY * this.density;
        }

        if (this.x > canvas.width || this.x < 0) {
          this.x = Math.random() * canvas.width;
        }
        if (this.y > canvas.height || this.y < 0) {
          this.y = Math.random() * canvas.height;
        }
      }
    }

    const init = () => {
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      connectParticles();
      requestAnimationFrame(animate);
    };

    const connectParticles = () => {
      const connectionDistance = theme === 'dark' ? 100 : 120;
      const lineOpacity = theme === 'dark' ? 0.5 : 0.3;

      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${lineOpacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  return <canvas ref={canvasRef} />;
};

const Header = ({ toggleTheme, theme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const headerClass = `header ${theme}`;
  const navClass = `header-nav ${menuOpen ? 'open' : ''}`;
  const boxClass = `menu-box ${theme}`;

  return (
    <header className={headerClass}>
      <div className="container header-container">
        <h1>La Mejor Peluquería</h1>
        <nav className={navClass}>
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#servicios">Servicios</a></li>
            <li><a href="#precios">Precios</a></li>
            <li><a href="#reservar">Reservar</a></li>
          </ul>
        </nav>
        <button onClick={toggleTheme} className="theme-toggle">{theme === 'light' ? '🌙' : '☀️'}</button>
      </div>
    </header>
  );
};

const Home = () => {
  return (
    <section id="inicio" className="section home full-height">
      <div className="container">
        <h2>Bienvenido a La Mejor Peluquería</h2>
        <p>Encuentra el mejor corte, color y barba en nuestra peluquería.</p>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { name: 'Corte', icon: '💇‍♂️' },
    { name: 'Color', icon: '🎨' },
    { name: 'Barba', icon: '🧔‍♂️' },
    { name: 'Tratamiento', icon: '💆‍♀️' }
  ];

  return (
    <section id="servicios" className="section services full-height">
      <div className="container">
        <h2>Servicios</h2>
        <div className="services-container">
          {services.map((service) => (
            <div key={service.name} className="service-card">
              <i>{service.icon}</i>
              <h3>{service.name}</h3>
              <p>Descubre nuestros servicios de {service.name.toLowerCase()}.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Prices = () => {
  return (
    <section id="precios" className="section prices full-height">
      <div className="container">
        <h2>Precios</h2>
        <ul>
          <li>Corte: $50</li>
          <li>Color: $70</li>
          <li>Barba: $30</li>
          <li>Tratamiento: $100</li>
        </ul>
      </div>
    </section>
  );
};

const Reserve = () => {
  return (
    <section id="reservar" className="section reserve full-height">
      <div className="container">
        <h2>Reserva tu Hora</h2>
        <p>Por favor, usa el siguiente formulario para reservar una hora.</p>
        <iframe src="https://calendly.com/your-placeholder-url" width="100%" height="600px"></iframe>
      </div>
    </section>
  );
};

const Footer = ({ theme }) => {
  const footerClass = `footer ${theme}`;
  return (
    <footer className={footerClass}>
      <div className="container footer-container">
        <p> &copy; {new Date().getFullYear()} La Mejor Peluquería. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className="App">
      <ParticleBackground theme={theme} />
      <Header toggleTheme={toggleTheme} theme={theme} />
      <Home />
      <Services />
      <Prices />
      <Reserve />
      <Footer theme={theme} />
    </div>
  );
}

export default App;
