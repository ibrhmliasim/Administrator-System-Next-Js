// app/users/[userId]/edit/page.tsx
import { EditPage } from '@/components/users/containers/EditPage';

export default async function Page({ params }: { params: Promise<{ userId: string }> }) {
  const resolvedParams = await params; 
  const userId = Number(resolvedParams.userId);

  if (Number.isNaN(userId)) return <div>Invalid ID</div>;

  return <EditPage userId={userId} />;
}