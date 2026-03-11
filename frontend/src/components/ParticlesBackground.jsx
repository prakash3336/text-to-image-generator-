import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "tsparticles-slim";

const ParticlesBackground = () => {

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: -1 },

        particles: {
          number: { value: 80 },

          color: { value: "#3b82f6" },

          links: {
            enable: true,
            color: "#3b82f6",
            distance: 150,
            opacity: 0.4
          },

          move: {
            enable: true,
            speed: 2
          },

          size: {
            value: 3
          }
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "repulse"
            },
            onClick: {
              enable: true,
              mode: "push"
            }
          }
        }
      }}
    />
  );
};

export default ParticlesBackground;