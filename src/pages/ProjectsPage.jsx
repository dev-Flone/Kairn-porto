import { projects } from '../data/portfolio';
import { PageIntro } from '../components/ui/PageIntro';
import { ProjectCard } from '../components/projects/ProjectCard';

export default function ProjectsPage(){return <div className="container page-shell"><PageIntro number="03" kicker="SELECTED WORK" title={<>A collection of<br/><span>things I've built.</span></>} description="A mix of learning projects and practical experiments. Each one represents a new problem, a new tool, or a new lesson."/><div className="projects-toolbar"><span className="mono">04 PROJECTS</span><span className="mono">2025 — 2026</span></div><div className="projects-grid">{projects.map(p=><ProjectCard project={p} key={p.id}/>)}</div></div>}
