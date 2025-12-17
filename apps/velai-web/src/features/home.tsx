import { ActivityCard } from '@/components/activity-card';
import { Header } from '@/components/header';
import { Spinner } from '@/components/ui/spinner';
import { useInfiniteStravaActivities } from '@/lib/strava';
import { ScrollArea } from '@radix-ui/react-scroll-area';
import { useEffect, useRef } from 'react';

export function Home() {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteStravaActivities(30);

  const observerTarget = useRef<HTMLDivElement>(null);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Flatten all pages into a single array
  const activities = data?.pages.flatMap((page) => page) ?? [];

  return (
    <div className="min-h-screen bg-neutral-950">
      <Header />

      <div className="max-w-2xl mx-auto px-4 py-6">
        {isLoading && (
          <div className="py-12 text-center">
            <Spinner className="size-16 mx-auto mb-4" />
            <p className="text-neutral-400">Memuat aktivitas...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-950 border border-red-900 text-red-400 rounded-lg p-4">
            <p className="font-semibold">Gagal memuat aktivitas</p>
            <p className="text-sm mt-1">{error.message}</p>
          </div>
        )}

        {!isLoading && activities.length === 0 && (
          <div className="text-center py-12 bg-neutral-900 rounded-xl border border-neutral-800">
            <span className="text-6xl mb-4 block">🏃‍♂️</span>
            <h3 className="text-xl font-bold text-white mb-2">
              Belum ada aktivitas
            </h3>
            <p className="text-neutral-400">
              Mulai lacak latihan Anda untuk melihatnya di sini!
            </p>
          </div>
        )}

        {activities.length > 0 && (
          <>
            <ScrollArea className="space-y-4">
              {activities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </ScrollArea>

            <div ref={observerTarget} className="py-8">
              {isFetchingNextPage && (
                <div className="flex items-center justify-center">
                  <div className="text-center">
                    <Spinner className="size-12 mx-auto mb-4" />
                    <p className="text-sm text-neutral-400">
                      Memuat lebih banyak...
                    </p>
                  </div>
                </div>
              )}
              {!hasNextPage && activities.length > 0 && (
                <p className="text-center text-sm text-neutral-500">
                  Anda telah mencapai akhir! 🎉
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
