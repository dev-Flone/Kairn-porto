import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';

export function ProjectCard({project}){return <Link to={`/projects/${project.id}`} className="project-card"><ProjectVisual project={project}/><div className="project-card-info"><div><span className="mono project-index">{project.number} — {project.category}</span><h3>{project.name}</h3><p>{project.summary}</p></div><span className="round-arrow"><ArrowUpRight size={19}/></span></div><div className="tag-row">{project.stack.slice(0,4).map(s=><span className="tag" key={s}>{s}</span>)}</div></Link>}
