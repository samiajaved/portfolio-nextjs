import Image from "next/image";
import Link from "next/link";

const imageData = [
  { src: "/projects/image3.jpg", alt: "Project 3" },
  { src: "/projects/image2.jpg", alt: "Project 2" },
  { src: "/projects/image1.jpg", alt: "Project 1" },
  { src: "/projects/image4.jpg", alt: "Project 4" },
];
const  projectLinks = [
  {href :"https://artisy-nextjs.vercel.app/", alt : "artisy website build with nextjs"},
  {href: "https://unit-converter-python-ahd9635ngc8brzay6m36hb.streamlit.app/", alt:"unit converter build with python"},
  {href: "https://hackhaton-milston-1.vercel.app/", alt: "resume builder build with HTML, CSS, typescript"},
  {href: "https://vercel.com/samiajaveds-projects/resume-builder/settings/general", alt: "resume builder build with HTML, CSS, typescript"}
];



const Projects = () => {
  return (
    <div className="grid md:grid-cols-2 gap-4 w-full">
      {imageData.map((img, index) => (
        <div key={index} className="relative group">
          <Image
            src={img.src}
            alt={img.alt}
            width={700}
            height={400}
            className="w-full h-auto"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">   
            
            
            <Link href={projectLinks[index]?.href || "#"} target="_blank" rel="noopener noreferrer">
              <span className="text-white text-lg underline">View Project</span>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projects;
