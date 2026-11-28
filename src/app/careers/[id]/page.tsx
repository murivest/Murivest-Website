// app/career/[id]/page.tsx
import { notFound } from 'next/navigation';
import { client } from '@/sanity/lib/client'; // ← adjust
import type { Career } from '@/lib/career';
import CareerDetail from './CareerDetail';

interface CareerPageProps {
  params: { id: string };
}

export default async function CareerPage({ params }: CareerPageProps) {
  const career = await client.fetch<Career | null>(
    /* groq */ `*[_type == "career" && _id == $id && isActive == true][0]{
      _id, title, employmentType, location, summary,
      compensation, compensationNotes, responsibilities,
      earningOpportunities, aboutTheRole, requirements
    }`,
    { id: params.id },
  );

  if (!career) notFound();

  return <CareerDetail career={career} />;
}