import EditTaskClient from './EditTaskClient';

export function generateStaticParams() {
  return [{ id: 'dynamic' }];
}

export default function Page() {
  return <EditTaskClient />;
}
