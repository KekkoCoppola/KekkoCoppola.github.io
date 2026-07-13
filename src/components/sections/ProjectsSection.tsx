import InfiniteMenu from '../ui/InfiniteMenu';
import { projects } from '../../data/portfolioData';

const menuItems = projects.map(project => ({
  image: project.images.left1,
  link: project.link,
  title: project.name,
  description: project.desc
}));

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-30 relative pb-20 sm:pb-32 w-full pt-16 sm:pt-20">
      <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] mb-10 sm:mb-16">
        Progetti
      </h2>

      <div className="relative w-full h-[70vh] sm:h-[80vh]">
        <InfiniteMenu items={menuItems} />
      </div>
    </section>
  );
}
