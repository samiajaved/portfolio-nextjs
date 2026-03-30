import Image from "next/image"

interface Skill {
    title: string;
    image: string;
    items: string[];
}

const skillsData: Skill[] = [
    {
        title: "Front-end",
        image: "/skills/front-end.png",
        items: ["HTML", "CSS", "Typescript", "NextJS", "Tailwind CSS", "OpenAI Agent SDK"]
    },
    {
        title: "Back-end",
        image: "/skills/coding.png",
        items: ["Python", "Typescript", "API Integeration"]
    },
    {
        title: "Tools",
        image: "/skills/tools.png",
        items: ["Sanity", "Stripe", "Figma", "Clerk", "Git and Github"]
    }
];

export default function Skills() {
    return (
        <section className=" text-black p-4 md:p-20 bg-gradient-to-r from-emerald-400/50 via-teal-300/50 to-lime-200/50">
            <h1 className="text-center font-sans text-3xl mb-4">Skills Overview</h1>
            <p className="p-4 text-center">I have hands-on experience building fully functional websites using front-end and back-end with tools like Clerk, Sanity, and Stripe.</p>

            <div className="md:flex md:justify-evenly md:py-10 md:px-5 md:gap-6 ">
                {skillsData.map((skill, index) => (
                    <div key={index} className="bg-slate-100 p-6 rounded-lg shadow-sm flex-1 max-w-sm m-8 md:l-0">
                        <div className="relative h-24 md:mb-4">
                            <Image
                                src={skill.image}
                                alt={`${skill.title} icon`}
                                fill
                                className="object-contain -mt-12"
                            />
                        </div>
                        <h2 className="md-text-3xl font-semibold md:mb-4">{skill.title}</h2>
                        <ul className="space-y-2">
                            {skill.items.map((item, itemIndex) => (
                                <li key={itemIndex} className="flex items-center">
                                    <span className="mr-2">✔</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}