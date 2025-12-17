import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import { apiJSON } from './api-client';
import { useAuthStore } from './auth-store';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function getStravaAuthUrl(): Promise<string> {
  const response = await fetch(`${API_BASE_URL}/api/auth/strava`);

  if (!response.ok) {
    throw new Error('Failed to get Strava authorization URL');
  }

  const data = await response.json();
  return data.url;
}

export function useStravaAuth() {
  return useMutation({
    mutationFn: getStravaAuthUrl,
    onSuccess: (authUrl: string) => {
      window.location.href = authUrl;
    },
    onError: (error: Error) => {
      console.error('Failed to get Strava auth URL:', error);
    },
  });
}

interface StravaTokenResponse {
  token_type: string;
  expires_at: number;
  expires_in: number;
  refresh_token: string;
  access_token: string;
  athlete: {
    id: number;
    username: string;
    firstname: string;
    lastname: string;
  };
}

export async function exchangeStravaToken(
  code: string
): Promise<StravaTokenResponse> {
  const response = await fetch(`${API_BASE_URL}/api/auth/strava/callback`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ code }),
  });

  if (!response.ok) {
    const errorData = await response.text();
    console.error('Token exchange failed:', response.status, errorData);
    throw new Error(
      `Failed to exchange token: ${response.status} - ${errorData}`
    );
  }

  const data = await response.json();
  return data;
}

export async function refreshStravaToken(): Promise<StravaTokenResponse> {
  const refreshToken = useAuthStore.getState().refreshToken;

  if (!refreshToken) {
    throw new Error('No refresh token available');
  }

  const response = await fetch(`${API_BASE_URL}/api/auth/strava/refresh`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });

  if (!response.ok) {
    throw new Error('Failed to refresh token');
  }

  const data = await response.json();

  // Update Zustand store with new tokens only (preserve athlete data)
  useAuthStore.getState().updateTokens(data.access_token, data.refresh_token);

  return data;
}

export interface StravaActivity {
  id: number;
  name: string;
  distance: number;
  moving_time: number;
  elapsed_time: number;
  total_elevation_gain: number;
  type: string;
  sport_type: string;
  start_date: string;
  start_date_local: string;
  timezone: string;
  average_speed: number;
  max_speed: number;
  average_cadence?: number;
  average_heartrate?: number;
  max_heartrate?: number;
  kilojoules?: number;
}

export async function getStravaActivities(
  page = 1,
  perPage = 30
): Promise<StravaActivity[]> {
  return apiJSON<StravaActivity[]>(
    `/api/strava/activities?page=${page}&per_page=${perPage}`
  );
}

export function useStravaActivities(page = 1, perPage = 30) {
  return useQuery({
    queryKey: ['strava-activities', page, perPage],
    queryFn: () => getStravaActivities(page, perPage),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useInfiniteStravaActivities(perPage = 30) {
  return useInfiniteQuery({
    queryKey: ['strava-activities-infinite'],
    queryFn: ({ pageParam = 1 }) => getStravaActivities(pageParam, perPage),
    getNextPageParam: (lastPage: StravaActivity[], allPages: StravaActivity[][]) => {
      // If the last page has fewer items than perPage, we've reached the end
      if (lastPage.length < perPage) return undefined;
      return allPages.length + 1;
    },
    initialPageParam: 1,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export interface StravaActivityDetail extends StravaActivity {
  resource_state?: number;
  external_id?: string;
  upload_id?: number;
  athlete?: {
    id: number;
    resource_state: number;
  };
  utc_offset?: number;
  start_latlng?: [number, number];
  end_latlng?: [number, number];
  achievement_count?: number;
  kudos_count?: number;
  comment_count?: number;
  athlete_count?: number;
  photo_count?: number;
  total_photo_count?: number;
  map?: {
    id: string;
    polyline: string;
    resource_state: number;
    summary_polyline: string;
  };
  trainer?: boolean;
  commute?: boolean;
  manual?: boolean;
  private?: boolean;
  flagged?: boolean;
  gear_id?: string;
  from_accepted_tag?: boolean;
  average_temp?: number;
  average_watts?: number;
  weighted_average_watts?: number;
  device_watts?: boolean;
  has_heartrate?: boolean;
  max_watts?: number;
  elev_high?: number;
  elev_low?: number;
  pr_count?: number;
  has_kudoed?: boolean;
  workout_type?: number;
  suffer_score?: number | null;
  description?: string;
  calories?: number;
  device_name?: string;
  embed_token?: string;
  segment_leaderboard_opt_out?: boolean;
  leaderboard_opt_out?: boolean;
  hide_from_home?: boolean;
  partner_brand_tag?: any;
  photos?: {
    primary?: {
      id: number | null;
      unique_id: string;
      urls: {
        '100'?: string;
        '600'?: string;
      };
      source: number;
    };
    use_primary_photo: boolean;
    count: number;
  };
  highlighted_kudosers?: Array<{
    destination_url: string;
    display_name: string;
    avatar_url: string;
    show_name: boolean;
  }>;
  gear?: {
    id: string;
    primary: boolean;
    name: string;
    resource_state: number;
    distance: number;
  };
  laps?: Array<{
    id: number;
    resource_state: number;
    name: string;
    activity: {
      id: number;
      resource_state: number;
    };
    athlete: {
      id: number;
      resource_state: number;
    };
    elapsed_time: number;
    moving_time: number;
    start_date: string;
    start_date_local: string;
    distance: number;
    start_index: number;
    end_index: number;
    total_elevation_gain: number;
    average_speed: number;
    max_speed: number;
    average_cadence?: number;
    device_watts?: boolean;
    average_watts?: number;
    lap_index: number;
    split: number;
  }>;
  splits_metric?: Array<{
    distance: number;
    elapsed_time: number;
    elevation_difference: number;
    moving_time: number;
    split: number;
    average_speed: number;
    pace_zone: number;
  }>;
  best_efforts?: Array<{
    id: number;
    resource_state: number;
    name: string;
    activity: {
      id: number;
      resource_state: number;
    };
    athlete: {
      id: number;
      resource_state: number;
    };
    elapsed_time: number;
    moving_time: number;
    distance: number;
    start_date: string;
    start_date_local: string;
    achievements: any[];
    kom_rank?: number | null;
    pr_rank?: number | null;
    hidden: boolean;
  }>;
  segment_efforts?: Array<{
    id: number;
    resource_state: number;
    name: string;
    activity: {
      id: number;
      resource_state: number;
    };
    athlete: {
      id: number;
      resource_state: number;
    };
    elapsed_time: number;
    moving_time: number;
    start_date: string;
    start_date_local: string;
    distance: number;
    start_index: number;
    end_index: number;
    average_cadence?: number;
    device_watts?: boolean;
    average_watts?: number;
    segment: {
      id: number;
      resource_state: number;
      name: string;
      activity_type: string;
      distance: number;
      average_grade: number;
      maximum_grade: number;
      elevation_high: number;
      elevation_low: number;
      start_latlng: [number, number];
      end_latlng: [number, number];
      climb_category: number;
      city: string;
      state: string;
      country: string;
      private: boolean;
      hazardous: boolean;
      starred: boolean;
    };
    kom_rank?: number | null;
    pr_rank?: number | null;
    achievements: any[];
    hidden: boolean;
  }>;
  [key: string]: any; // Allow any additional fields from Strava API
}

export async function getStravaActivityById(
  activityId: string
): Promise<StravaActivityDetail> {
  return apiJSON<StravaActivityDetail>(`/api/strava/activities/${activityId}`);
}

export function useStravaActivity(activityId: string) {
  return useQuery({
    queryKey: ['strava-activity', activityId],
    queryFn: () => getStravaActivityById(activityId),
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!activityId,
  });
}
