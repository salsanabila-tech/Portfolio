import LogoLoop from './LogoLoop';
import { SiReact, SiJavascript, SiTypescript, SiNodedotjs, SiLaravel, SiMysql, SiPython, SiGit, SiTailwindcss, SiVite } from 'react-icons/si';

function MarqueeLogos() {
  const technologies = [
    { node: <SiReact />, title: 'React', href: 'https://react.dev' },
    { node: <SiJavascript />, title: 'JavaScript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
    { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
    { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org' },
    { node: <SiLaravel />, title: 'Laravel', href: 'https://laravel.com' },
    { node: <SiMysql />, title: 'MySQL', href: 'https://www.mysql.com' },
    { node: <SiPython />, title: 'Python', href: 'https://www.python.org' },
    { node: <SiGit />, title: 'Git', href: 'https://git-scm.com' },
    { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
    { node: <SiVite />, title: 'Vite', href: 'https://vitejs.dev' }
  ];

  return (
    <section className="marquee-section">
      <div style={{ height: '100px', display: 'flex', alignItems: 'center' }}>
        <LogoLoop
          logos={technologies}
          speed={50}
          direction="left"
          logoHeight={48}
          gap={48}
          hoverSpeed={20}
          scaleOnHover
          fadeOut
          fadeOutColor="var(--bg)"
          ariaLabel="Technologies I work with"
        />
      </div>
    </section>
  );
}

export default MarqueeLogos;
