import { notFound } from 'next/navigation';
import { ProjectWorkspace } from '@/components/project-workspace';
import { crawlHistory, crawledPages, issues, projects } from '@/lib/mock-data';

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();

  const projectHistory = crawlHistory.filter((item) => item.projectId === id);
  const fallbackHistory = projectHistory.length ? projectHistory : crawlHistory.slice(0, 4).map((item) => ({ ...item, projectId: id, projectName: project.name, domain: project.domain }));

  return <ProjectWorkspace project={project} issues={issues} pages={crawledPages} history={fallbackHistory} />;
}
