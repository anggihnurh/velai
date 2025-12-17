import { StravaActivity } from '@/lib/strava';
import { useNavigate } from '@tanstack/react-router';

function formatDistance(meters: number): string {
  const km = meters / 1000;
  return `${km.toFixed(2)} km`;
}

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m ${secs}s`;
}

function formatPace(distanceMeters: number, timeSeconds: number): string {
  const kmh = distanceMeters / 1000 / (timeSeconds / 3600);
  return `${kmh.toFixed(1)} km/h`;
}

function getActivityIcon(sportType: string): string {
  const icons: Record<string, string> = {
    Run: '🏃',
    Ride: '🚴',
    Swim: '🏊',
    Walk: '🚶',
    Hike: '🥾',
    Workout: '💪',
    Yoga: '🧘',
    WeightTraining: '🏋️',
    default: '🏃',
  };
  return icons[sportType] || icons.default;
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  // Less than 1 hour: show minutes
  if (diffHours < 1) {
    if (diffMins < 1) return 'Baru saja';
    return `${diffMins} menit lalu`;
  }

  // Less than 24 hours: show hours
  if (diffHours < 24) {
    return `${diffHours} jam lalu`;
  }

  // Less than 7 days: show days
  if (diffDays < 7) {
    return `${diffDays} hari lalu`;
  }

  // More than 7 days: show actual date
  return date.toLocaleDateString('id-ID', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}

export function ActivityCard({ activity }: { activity: StravaActivity }) {
  const navigate = useNavigate();
  const timeAgo = formatTimeAgo(activity.start_date);

  const handleAnalyze = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate({
      to: '/activity/$activityId',
      params: { activityId: activity.id.toString() },
    });
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 hover:border-neutral-700 transition-colors">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">
            {getActivityIcon(activity.sport_type)}
          </span>
          <div>
            <h3 className="font-semibold text-lg text-white">
              {activity.name}
            </h3>
            <p className="text-sm text-neutral-500">{timeAgo}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div>
          <p className="text-xs text-neutral-500 uppercase font-medium">Jarak</p>
          <p className="text-lg font-bold text-white">
            {formatDistance(activity.distance)}
          </p>
        </div>
        <div>
          <p className="text-xs text-neutral-500 uppercase font-medium">Durasi</p>
          <p className="text-lg font-bold text-white">
            {formatDuration(activity.moving_time)}
          </p>
        </div>
        <div>
          <p className="text-xs text-neutral-500 uppercase font-medium">
            Kecepatan
          </p>
          <p className="text-lg font-bold text-white">
            {formatPace(activity.distance, activity.moving_time)}
          </p>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="flex gap-4 mt-4 pt-4 border-t border-neutral-800">
        {activity.total_elevation_gain > 0 && (
          <div className="flex items-center gap-1 text-sm text-neutral-300">
            <span>⬆️</span>
            <span>{activity.total_elevation_gain.toFixed(0)}m</span>
          </div>
        )}
        {activity.average_heartrate ? (
          <div className="flex items-center gap-1 text-sm text-neutral-300">
            <span>❤️</span>
            <span>{activity.average_heartrate.toFixed(0)} bpm</span>
          </div>
        ) : null}
        {activity.kilojoules ? (
          <div className="flex items-center gap-1 text-sm text-neutral-300">
            <span>🔥</span>
            <span>{(activity.kilojoules * 0.239).toFixed(0)} cal</span>
          </div>
        ) : null}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-800">
        <span className="inline-block px-3 py-1 text-xs font-semibold bg-neutral-800 text-neutral-300 rounded-full">
          {activity.sport_type}
        </span>
        <button
          onClick={handleAnalyze}
          className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg font-semibold text-sm transition-colors"
        >
          <span>🤖</span>
        </button>
      </div>
    </div>
  );
}
