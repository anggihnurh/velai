import { useStravaActivity } from '@/lib/strava';
import { Link, useParams } from '@tanstack/react-router';

export function ActivityDetails() {
  const { activityId } = useParams({ from: '/activity/$activityId' });
  const { data: activity, isLoading, error } = useStravaActivity(activityId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neutral-600 mx-auto mb-4"></div>
          <p className="text-neutral-400">Memuat aktivitas...</p>
        </div>
      </div>
    );
  }

  if (error || !activity) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-semibold mb-2 text-white">Aktivitas tidak ditemukan</p>
          <p className="text-sm text-neutral-400 mb-4">
            {error?.message || 'Tidak dapat memuat detail aktivitas'}
          </p>
          <Link to="/" className="text-neutral-300 hover:text-white font-medium">
            Kembali ke Aktivitas
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="sticky top-0 bg-neutral-900 border-b border-neutral-800 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/" className="text-neutral-400 hover:text-white font-medium">
            ← Kembali
          </Link>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-white">{activity.name}</h1>
            <p className="text-sm text-neutral-400">
              {new Date(activity.start_date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* Key Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Distance */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">📏</span>
              <p className="text-xs text-neutral-500 uppercase font-medium">Jarak</p>
            </div>
            <p className="text-3xl font-bold text-white">{(activity.distance / 1000).toFixed(2)}</p>
            <p className="text-sm text-neutral-400">kilometer</p>
          </div>

          {/* Duration */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">⏱️</span>
              <p className="text-xs text-neutral-500 uppercase font-medium">Durasi</p>
            </div>
            <p className="text-3xl font-bold text-white">
              {Math.floor(activity.moving_time / 3600)}:{String(Math.floor((activity.moving_time % 3600) / 60)).padStart(2, '0')}
            </p>
            <p className="text-sm text-neutral-400">jam:menit</p>
          </div>

          {/* Elevation */}
          {activity.total_elevation_gain > 0 && (
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">⛰️</span>
                <p className="text-xs text-neutral-500 uppercase font-medium">Ketinggian</p>
              </div>
              <p className="text-3xl font-bold text-white">{activity.total_elevation_gain.toFixed(0)}</p>
              <p className="text-sm text-neutral-400">meter naik</p>
            </div>
          )}

          {/* Average Speed */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">⚡</span>
              <p className="text-xs text-neutral-500 uppercase font-medium">Kec. Rata-rata</p>
            </div>
            <p className="text-3xl font-bold text-white">{activity.average_speed ? (activity.average_speed * 3.6).toFixed(1) : '0.0'}</p>
            <p className="text-sm text-neutral-400">km/h</p>
          </div>

          {/* Heart Rate */}
          {activity.average_heartrate && (
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">❤️</span>
                <p className="text-xs text-neutral-500 uppercase font-medium">Detak Jantung Rata-rata</p>
              </div>
              <p className="text-3xl font-bold text-white">{activity.average_heartrate.toFixed(0)}</p>
              <p className="text-sm text-neutral-400">bpm</p>
            </div>
          )}

          {/* Max Heart Rate */}
          {activity.max_heartrate && (
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">💓</span>
                <p className="text-xs text-neutral-500 uppercase font-medium">Detak Jantung Maks</p>
              </div>
              <p className="text-3xl font-bold text-white">{activity.max_heartrate.toFixed(0)}</p>
              <p className="text-sm text-neutral-400">bpm</p>
            </div>
          )}
        </div>

        {/* Additional Info */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
          <h3 className="text-sm font-semibold mb-3 text-neutral-400 uppercase">Info Tambahan</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-500">Jenis Olahraga</span>
              <span className="font-medium text-white">{activity.sport_type}</span>
            </div>
            {activity.calories && (
              <div className="flex justify-between">
                <span className="text-neutral-500">Kalori</span>
                <span className="font-medium text-white">{activity.calories.toFixed(0)} kkal</span>
              </div>
            )}
            {activity.max_speed && (
              <div className="flex justify-between">
                <span className="text-neutral-500">Kec. Maks</span>
                <span className="font-medium text-white">{(activity.max_speed * 3.6).toFixed(1)} km/j</span>
              </div>
            )}
            {activity.average_watts && (
              <div className="flex justify-between">
                <span className="text-neutral-500">Daya Rata-rata</span>
                <span className="font-medium text-white">{activity.average_watts.toFixed(0)} W</span>
              </div>
            )}
            {activity.kilojoules && (
              <div className="flex justify-between">
                <span className="text-neutral-500">Energi</span>
                <span className="font-medium text-white">{activity.kilojoules.toFixed(0)} kJ</span>
              </div>
            )}
            {activity.average_cadence && (
              <div className="flex justify-between">
                <span className="text-neutral-500">Kadence Rata-rata</span>
                <span className="font-medium text-white">{activity.average_cadence.toFixed(0)} rpm</span>
              </div>
            )}
            {activity.kudos_count !== undefined && (
              <div className="flex justify-between">
                <span className="text-neutral-500">Kudos</span>
                <span className="font-medium text-white">👍 {activity.kudos_count}</span>
              </div>
            )}
            {activity.achievement_count !== undefined && activity.achievement_count > 0 && (
              <div className="flex justify-between">
                <span className="text-neutral-500">Pencapaian</span>
                <span className="font-medium text-white">🏆 {activity.achievement_count}</span>
              </div>
            )}
          </div>
        </div>

        {/* AI Analysis */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🤖</span>
            <h2 className="text-lg font-semibold text-white">Analisis AI</h2>
          </div>
          <p className="text-neutral-400">
            Fitur analisis AI segera hadir...
          </p>
        </div>
      </div>
    </div>
  );
}
