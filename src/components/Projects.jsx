import SlickSlider from "react-slick";
import { motion } from "framer-motion";
import projects from "../data/projects";
import ProjectCard from "./ProjectCard";

const Slider = SlickSlider.default ?? SlickSlider;

const Projects = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: false,
    adaptiveHeight: true,
    pauseOnHover: true,
    autoplaySpeed: 2500,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-cyan-400 uppercase tracking-[8px] text-sm mb-4"
      >
        Featured Projects
      </motion.p>

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-5xl font-bold mb-16"
      >
        My Recent Work
      </motion.h2>

      <div className="-mx-4">
        <Slider {...settings}>
          {projects.map((project) => (
            <div
              key={project.id}
              className="px-3"
              style={{ transform: "translateZ(0)" }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Projects;

