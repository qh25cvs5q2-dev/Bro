'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { apiClient, User } from '@/lib/api';

interface ProfileFormData {
  firstName: string;
  lastName: string;
  phone: string;
  bio: string;
}

export default function SettingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormData>();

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
      const profileData = await apiClient.getProfile();
      setUser(profileData.user);
      reset({
        firstName: profileData.user.first_name || '',
        lastName: profileData.user.last_name || '',
        phone: profileData.user.phone || '',
        bio: profileData.user.bio || '',
      });
    } catch (err) {
      setMessage({
        type: 'error',
        text: (err as Error).message || 'Failed to load profile',
      });
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: ProfileFormData) => {
    setMessage({ type: '', text: '' });
    setSaving(true);

    try {
      const response = await apiClient.updateProfile({
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        bio: data.bio,
      });

      setUser(response.user);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setMessage({
        type: 'error',
        text: (err as Error).message || 'Failed to update profile',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessage({ type: 'error', text: 'Please select an image file' });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: 'error', text: 'File size must be less than 5MB' });
      return;
    }

    setMessage({ type: '', text: '' });
    setUploading(true);

    try {
      const response = await apiClient.uploadAvatar(file);
      setMessage({ type: 'success', text: 'Avatar updated successfully!' });
      loadProfile();
    } catch (err) {
      setMessage({
        type: 'error',
        text: (err as Error).message || 'Failed to upload avatar',
      });
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading settings...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Account Settings</h1>

        {message.text && (
          <div
            className={`px-4 py-3 rounded-lg mb-6 ${
              message.type === 'success'
                ? 'bg-green-50 border border-green-200 text-green-700'
                : 'bg-red-50 border border-red-200 text-red-700'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="card mb-8">
          <h2 className="text-2xl font-semibold mb-6">Profile Picture</h2>
          
          <div className="flex items-center gap-6">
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

            <div>
              <label className="btn btn-secondary cursor-pointer">
                {uploading ? 'Uploading...' : 'Change Avatar'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
              <p className="text-sm text-gray-500 mt-2">
                JPG, PNG or GIF (max 5MB)
              </p>
            </div>
          </div>
        </div>

        <div className="card mb-8">
          <h2 className="text-2xl font-semibold mb-6">Personal Information</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="label">
                  First Name
                </label>
                <input
                  id="firstName"
                  type="text"
                  className="input"
                  {...register('firstName', {
                    maxLength: {
                      value: 100,
                      message: 'First name must be less than 100 characters',
                    },
                  })}
                />
                {errors.firstName && (
                  <p className="error-text">{errors.firstName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="lastName" className="label">
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  className="input"
                  {...register('lastName', {
                    maxLength: {
                      value: 100,
                      message: 'Last name must be less than 100 characters',
                    },
                  })}
                />
                {errors.lastName && (
                  <p className="error-text">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="label">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="input bg-gray-100"
                value={user.email}
                disabled
              />
              <p className="text-sm text-gray-500 mt-1">
                Email cannot be changed
              </p>
            </div>

            <div>
              <label htmlFor="phone" className="label">
                Phone
              </label>
              <input
                id="phone"
                type="tel"
                className="input"
                {...register('phone')}
              />
            </div>

            <div>
              <label htmlFor="bio" className="label">
                Bio
              </label>
              <textarea
                id="bio"
                rows={4}
                className="input"
                {...register('bio', {
                  maxLength: {
                    value: 1000,
                    message: 'Bio must be less than 1000 characters',
                  },
                })}
              />
              {errors.bio && (
                <p className="error-text">{errors.bio.message}</p>
              )}
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => router.push('/profile')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        <div className="card">
          <h2 className="text-2xl font-semibold mb-4">Account Information</h2>
          <div className="space-y-2 text-sm text-gray-600">
            <p>
              <strong>Member since:</strong>{' '}
              {new Date(user.created_at).toLocaleDateString()}
            </p>
            <p>
              <strong>Last updated:</strong>{' '}
              {new Date(user.updated_at).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
