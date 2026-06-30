// Images
import dapp from "../assets/certificate/img/DApp.jpeg";
import hackathon from "../assets/certificate/img/Hackathon.jpeg";
import llm from "../assets/certificate/img/LLM.jpeg";
import ethicsImg from "../assets/certificate/img/ethics.png";
import osImg from "../assets/certificate/img/OS.png";



const certificates = [
  {
    id: 1,
    title: "DApp Development",
    issuer: "Workshop",
    image: dapp,
    pdf: dapp,
  },
  {
    id: 2,
    title: "Hackathon",
    issuer: "Competition",
    image: hackathon,
    pdf: hackathon,
  },
  {
    id: 3,
    title: "Large Language Models",
    issuer: "Workshop",
    image: llm,
    pdf: llm,
  },
  {
    id: 4,
    title: "Ethics in Engineering Practice",
    issuer: "NPTEL",
    image: ethicsImg,
    pdf: ethicsImg,
  },
  {
    id: 5,
    title: "Real Time Operating System",
    issuer: "NPTEL",
    image: osImg,
    pdf: osImg,
  },
];

export default certificates;