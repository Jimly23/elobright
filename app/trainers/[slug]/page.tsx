import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/src/components/Navbar';
import FooterSection from '@/src/components/FooterSection';
import TrainerDetailClient from '@/src/components/Trainers/TrainerDetailClient';
import {
  TRAINERS,
  getOtherTrainers,
  getTrainerBySlug,
} from '@/src/constants/trainers';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return TRAINERS.map((trainer) => ({ slug: trainer.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const trainer = getTrainerBySlug(slug);

  if (!trainer) {
    return { title: 'Trainer not found | Elobright' };
  }

  return {
    title: `${trainer.name} — ${trainer.role} | Elobright`,
    description: trainer.bio,
  };
}

export default async function TrainerDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const trainer = getTrainerBySlug(slug);

  if (!trainer) {
    notFound();
  }

  const otherTrainers = getOtherTrainers(slug);

  return (
    <>
      <Navbar />
      <TrainerDetailClient trainer={trainer} otherTrainers={otherTrainers} />
      <FooterSection />
    </>
  );
}
