import { motion } from 'framer-motion';
import logo1 from '../assets/Logo1.png';
import logo2 from '../assets/Logo2.png';
import logo3 from '../assets/Logo3.png';
import logo4 from '../assets/Logo4.png';
import logo5 from '../assets/Logo5.png';
import logo6 from '../assets/Logo6.png';
import logo7 from '../assets/Logo7.png';

export function Sponsors() {
  const logosArray = [
    { src: logo1, width: '138px', height: '22px' },
    { src: logo2, width: '138px', height: '22px' },
    { src: logo3, width: '138px', height: '30px' },
    { src: logo4, width: '138px', height: '22px' },
    { src: logo5, width: '138px', height: '26px' },
    { src: logo6, width: '138px', height: '29px' },
    { src: logo7, width: '138px', height: '22px' },
  ];

  return (
    <section className="bg-white antialiased">
      <div className="container mx-auto px-8 mb-2 lg:px-8 2xl:px-16 flex flex-col items-center justify-center">
        <h2 className="font-manrope font-bold pb-10 lg:pb-10 pt-5 text-center lg:text-start">
          Trusted By Over 100+ Startups and freelance business
        </h2>

        {/* Scrolling Animation */}
        <div className="relative overflow-hidden w-full">
          <motion.div
            className="flex"
            style={{ display: 'flex', gap: '20px', whiteSpace: 'nowrap' }}
            animate={{ x: ['0%', '-100%'] }}
            transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
          >
            {/* Render the logos twice for seamless looping */}
            {logosArray.concat(logosArray).map((logo, index) => (
              <img
                key={`logo-${index}`}
                src={logo.src}
                alt=""
                className="inline-block"
                style={{
                  width: logo.width,
                  height: logo.height,
                  flexShrink: 0,
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
