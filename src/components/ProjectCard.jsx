
import SlickSlider from "react-slick";
import { FaGithub } from "react-icons/fa";

const Slider = SlickSlider.default ?? SlickSlider;

const ProjectCard = ({ project }) => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 600,
    adaptiveHeight: true,
  };

  return (
    <div className="w-full min-w-0 bg-slate-900 rounded-3xl overflow-hidden border border-slate-700 hover:border-cyan-400 transition duration-300 h-full flex flex-col">

      {/* Project Images */}
      <div className="w-full">
        <Slider {...settings}>
          {project.images.map((image, index) => (
            <div key={index}>
              <img
                src={image}
                alt={project.title}
                className="w-full h-48 sm:h-56 object-cover"
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* Project Content */}
      <div className="p-5 sm:p-6 lg:p-8 flex flex-col flex-1">

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold break-words">
          {project.title}
        </h2>

        {/* Description */}
        <p className="text-gray-400 mt-4 sm:mt-5 leading-7 sm:leading-8">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mt-5 sm:mt-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="bg-cyan-500/20 text-cyan-300 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Features */}
        <ul className="mt-6 sm:mt-8 space-y-2 text-sm sm:text-base">
          {project.features.map((feature) => (
            <li key={feature} className="break-words">
              ✅ {feature}
            </li>
          ))}
        </ul>

        {/* GitHub Button */}
        <div className="flex flex-wrap gap-3 mt-auto pt-6 sm:pt-8">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl flex items-center gap-2 text-sm sm:text-base"
          >
            <FaGithub />
            GitHub
          </a>
        </div>

      </div>
    </div>
  );
};

export default ProjectCard;

