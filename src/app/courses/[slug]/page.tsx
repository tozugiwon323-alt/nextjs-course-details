
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Metadata } from 'next';
import { getCourseBySlug } from '@/lib/courses';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    return {
      title: 'Course Not Found',
    };
  }

  return {
    title: `${course.title} | Course Detail`,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [
        {
          url: course.image,
          width: 1200,
          height: 630,
          alt: course.title,
        },
      ],
      type: 'website',
    },
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: {
      '@type': 'Organization',
      name: course.provider.name,
      sameAs: course.provider.url,
    },
    offers: {
      '@type': 'Offer',
      price: course.price,
      priceCurrency: course.currency,
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: course.rating,
      reviewCount: course.reviewCount,
    },
  };

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <article className="grid md:grid-cols-2 gap-8 items-start">
        <section className="relative aspect-video w-full overflow-hidden rounded-xl shadow-lg" aria-label="Course Preview">
          <Image
            src={course.image}
            alt={course.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </section>

        <section className="space-y-6" aria-label="Course Details">
          <header>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
              {course.title}
            </h1>
            
            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mt-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium dark:bg-blue-900 dark:text-blue-100">
                {course.level}
              </span>
              <span>{course.duration}</span>
              <div className="flex items-center">
                <span className="text-yellow-500 mr-1" aria-hidden="true">★</span>
                <span>{course.rating} ({course.reviewCount} reviews)</span>
              </div>
            </div>
            {course.startDate && (
               <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                 Starts on: <time dateTime={course.startDate}>{new Date(course.startDate).toLocaleDateString()}</time>
               </div>
            )}
          </header>

          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            {course.description}
          </p>

          <footer className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Offered by</p>
                <p className="font-semibold text-gray-900 dark:text-white">{course.provider.name}</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {course.currency === 'USD' ? '$' : ''}{course.price}
                </p>
              </div>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Enroll Now
            </button>
          </footer>
        </section>
      </article>
    </main>
  );
}
