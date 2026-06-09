import { ProjectsClient } from '@/components/projects-client';
import { projects } from '@/lib/mock-data';

export const metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return <main className="page"><ProjectsClient initialProjects={projects} /></main>;
}
