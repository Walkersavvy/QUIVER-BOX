'use client';

import { useEffect, useMemo, useState, useCallback } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { type ISourceOptions } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';
import { loadEmittersPlugin } from '@tsparticles/plugin-emitters';

const Background = () => {
  const [init, setInit] = useState(false);
  const [particleLimit, setParticleLimit] = useState(65);


  const getParticleLimit = useCallback(() => {
    if (typeof window === 'undefined') return 65;

    const width = window.innerWidth;
    if (width < 640) return 35;
    if (width < 768) return 45;
    if (width < 1024) return 60;
    if (width < 1280) return 65;
    if (width < 1536) return 70;
    return 75;
  }, []);

  const getDynamicDelay = useCallback(
    (baseDelay: number) => {
      return baseDelay * (particleLimit > 50 ? 1.5 : 1);
    },
    [particleLimit],
  );

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
      await loadEmittersPlugin(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setParticleLimit(getParticleLimit());
      window.location.reload(); // Reload the page to mimic router.refresh()
    };

    setParticleLimit(getParticleLimit());

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [getParticleLimit]);

  const options: ISourceOptions = useMemo(
    () => ({
      background: {
        color: {
          value: 'transparent',
        },
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onHover: {
            enable: false,
            mode: 'repulse',
          },
        },
        modes: {
          repulse: {
            distance: 80,
            duration: 0.4,
            factor: 100,
            speed: 1,
            maxSpeed: 20,
            easing: 'ease-out-quad',
          },
        },
      },
      fullScreen: {
        enable: false,
        zIndex: -1,
      },
      emitters: [
        {
          position: {
            x: { min: 100, max: 100 },
            y: 0,
          },
          rate: {
            delay: getDynamicDelay(0.5),
            quantity: 1,
          },
          life: {
            duration: 0,
            count: 0,
          },
          particles: {
            move: {
              direction: 'bottom',
              speed: { min: 3, max: 5 },
              straight: false,
              angle: {
                offset: { min: -20, max: 20 },
                value: 225,
              },
            },
          },
        },
        {
          position: {
            x: 100,
            y: { min: 0, max: 50 },
          },
          rate: {
            delay: getDynamicDelay(0.3),
            quantity: 1,
          },
          life: {
            duration: 0,
            count: 0,
          },
          particles: {
            move: {
              direction: 'bottom',
              speed: { min: 3, max: 5 },
              straight: false,
              angle: {
                offset: { min: -20, max: 20 },
                value: 225,
              },
            },
          },
        },
      ],
      particles: {
        color: {
          value: '#ffffff',
        },
        links: {
          enable: false,
        },
        move: {
          direction: 'bottom',
          enable: true,
          outModes: {
            default: 'out',
            left: 'out',
            bottom: 'out',
            right: 'out',
            top: 'out',
          },
          random: false,
          speed: { min: 3, max: 5 },
          straight: false,
          angle: {
            offset: { min: -20, max: 20 },
            value: 225,
          },
        },
        number: {
          value: 0,
          limit: {
            value: particleLimit,
          },
        },
        opacity: {
          value: { min: 0.3, max: 0.8 },
          animation: {
            enable: true,
            speed: 2,
            sync: false,
          },
        },
        shape: {
          type: 'square',
        },
        size: {
          value: {
            min: 2,
            max: 4,
          },
          animation: {
            enable: true,
            speed: 3,
            sync: false,
          },
        },
        life: {
          duration: {
            sync: false,
            value: { min: 40, max: 80 },
          },
        },
      },
      detectRetina: true,
    }),
    [particleLimit, getDynamicDelay],
  );

  if (init) {
    return (
      <div className="w-full h-full">
        <Particles
          id="tsparticles"
          options={options}
          className="w-full h-full"
        />
      </div>
    );
  }

  return <></>;
};

export default Background;
