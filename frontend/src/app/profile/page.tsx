'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { apiClient, User, UserStats, Listing, Rating } from '@/lib/api';
import Link from 'next/link';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (status === 'authenticated' && session) {
      const accessToken = (session as any).accessToken;
      const refreshToken = (session as any).refreshToken;
      
      if (accessToken && refreshToken) {
        apiClient.setTokens(accessToken, refreshToken);
      }
      
      loadProfile();
    }
  }, [status, session]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const [profileData, listingsData, ratingsData] = await Promise.all([
        apiClient.getProfile(),
        apiClient.getListings(5, 0),
        apiClient.getRatings(5, 0),
      ]);

      setUser(profileData.user);
      setStats(profileData.stats);
      setListings(listingsData.listings);
      setRatings(ratingsData.ratings);
    } catch (err) {
      setError((err as Error).message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="card max-w-2xl mx-auto">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
          <button onClick={loadProfile} className="btn btn-primary mt-4">
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!user || !stats) {
    return null;
  }

  const averageRating = parseFloat(stats.ratings.average_rating);
  const totalRatings = parseInt(stats.ratings.total_ratings);
  const totalListings = parseInt(stats.listings.total_listings);
  const activeListings = parseInt(stats.listings.active_listings);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="card mb-8">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0">
              {user.avatar_url ? (
                <img
                  src={user.avatar_url}
                  alt="Profile"
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-3xl text-primary-600 font-semibold">
                    {user.first_name?.[0] || user.email[0].toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            <div className="flex-grow">
              <h1 className="text-3xl font-bold mb-2">
                {user.first_name || user.last_name
                  ? `${user.first_name || ''} ${user.last_name || ''}`.trim()
                  : 'User Profile'}
              </h1>
              <p className="text-gray-600 mb-4">{user.email}</p>
              {user.phone && (
                <p className="text-gray-600 mb-2">Phone: {user.phone}</p>
              )}
              {user.bio && (
                <p className="text-gray-700 mt-4">{user.bio}</p>
              )}
            </div>

            <Link href="/settings" className="btn btn-secondary">
              Edit Profile
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600">
              {totalListings}
            </div>
            <div className="text-gray-600 mt-1">Total Listings</div>
            <div className="text-sm text-gray-500 mt-1">
              {activeListings} active
            </div>
          </div>

          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600">
              {averageRating > 0 ? averageRating.toFixed(1) : 'N/A'}
            </div>
            <div className="text-gray-600 mt-1">Average Rating</div>
            {totalRatings > 0 && (
              <div className="flex items-center justify-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-5 h-5 ${
                      star <= averageRating
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            )}
          </div>

          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600">
              {totalRatings}
            </div>
            <div className="text-gray-600 mt-1">Total Ratings</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Recent Listings</h2>
            {listings.length > 0 ? (
              <div className="space-y-4">
                {listings.map((listing) => (
                  <div
                    key={listing.id}
                    className="border-b border-gray-200 pb-4 last:border-b-0"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {listing.title}
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">
                          {listing.description}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-primary-600 font-semibold">
                            ${listing.price}
                          </span>
                          <span
                            className={`text-xs px-2 py-1 rounded ${
                              listing.status === 'active'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {listing.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center py-8">
                No listings yet
              </p>
            )}
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Recent Ratings</h2>
            {ratings.length > 0 ? (
              <div className="space-y-4">
                {ratings.map((rating) => (
                  <div
                    key={rating.id}
                    className="border-b border-gray-200 pb-4 last:border-b-0"
                  >
                    <div className="flex items-center gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          className={`w-4 h-4 ${
                            star <= rating.rating
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    {rating.comment && (
                      <p className="text-gray-700 mb-2">{rating.comment}</p>
                    )}
                    <div className="text-sm text-gray-500">
                      By {rating.rated_by_first_name} {rating.rated_by_last_name}
                      {rating.listing_title && ` • ${rating.listing_title}`}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center py-8">
                No ratings yet
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
