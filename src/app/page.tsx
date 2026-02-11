
import Link from 'next/link';
import { getCourses } from '@/lib/courses';

export default async function Home() {
  const courses = await getCourses();
  

  return (
    <main className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
        Featured Courses
      </h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <Link 
            href={`/courses/${course.slug}`} 
            key={course.id}
            className="group block rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-shadow bg-white dark:bg-gray-900"
          >
            <div className="aspect-video relative bg-gray-100 dark:bg-gray-800">
              {/* Using standard img for list view optimization or next/image if preferred */}
              <img 
                src={course.image} 
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {course.level}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {course.rating} ★
                </span>
              </div>
              <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {course.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 line-clamp-2 text-sm">
                {course.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-semibold text-gray-900 dark:text-white">
                  {course.currency === 'USD' ? '$' : ''}{course.price}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  View Details →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
