import SlickSlider from "react-slick";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const Slider = SlickSlider.default ?? SlickSlider;

const ProjectCard = ({ project }) => {

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed:600,
  };

  return (
    <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-700 hover:border-cyan-400 transition duration-300 h-full flex flex-col">

      <Slider {...settings}>
        {project.images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={project.title}
            className="w-full h-56 object-cover"
          />
        ))}
      </Slider>

      <div className="p-8 flex flex-col flex-1">

        <h2 className="text-3xl font-bold">
          {project.title}
        </h2>

        <p className="text-gray-400 mt-5 leading-8">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3 mt-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <ul className="mt-8 space-y-2">
          {project.features.map((feature) => (
            <li key={feature}>
              ✅ {feature}
            </li>
          ))}
        </ul>

        <div className="flex gap-4 mt-auto pt-8">

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl flex items-center gap-2"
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