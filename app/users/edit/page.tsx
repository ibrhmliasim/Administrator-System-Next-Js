'use client';

import { useParams } from 'next/navigation';
import { EditPage } from '@/components/users/containers/EditPage';

export default function Page() {
  const params = useParams();
  const userId = Number(params.userId);

  if (Number.isNaN(userId)) return null;

  return <EditPage userId={userId} />;
}
