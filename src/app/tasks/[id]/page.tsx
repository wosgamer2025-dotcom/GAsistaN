import TaskDetailClient from './TaskDetailClient';

export function generateStaticParams() {
  return [{ id: 'dynamic' }];
}

export default function Page() {
  return <TaskDetailClient />;
}
