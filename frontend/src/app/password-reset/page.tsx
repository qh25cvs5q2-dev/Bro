'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { apiClient } from '@/lib/api';

interface ResetRequestFormData {
  email: string;
}

export default function PasswordResetPage() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetToken, setResetToken] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetRequestFormData>();

  const onSubmit = async (data: ResetRequestFormData) => {
    setError('');
    setLoading(true);

    try {
      const response = await apiClient.requestPasswordReset(data.email);
      setSuccess(true);
      if (response.resetToken) {
        setResetToken(response.resetToken);
      }
    } catch (err) {
      setError((err as Error).message || 'Failed to request password reset');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto">
        <div className="card">
          <h1 className="text-3xl font-bold mb-6 text-center">Reset Password</h1>

          {success ? (
            <div>
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
                If an account with that email exists, we&apos;ve sent a password
                reset link.
              </div>
              {resetToken && (
                <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg mb-4">
                  <p className="font-semibold mb-2">Development Mode</p>
                  <p className="text-sm mb-2">Your reset token:</p>
                  <code className="block bg-white p-2 rounded text-xs break-all">
                    {resetToken}
                  </code>
                  <Link
                    href={`/password-reset/confirm?token=${resetToken}`}
                    className="btn btn-primary w-full mt-3 block text-center"
                  >
                    Use Reset Token
                  </Link>
                </div>
              )}
              <Link href="/login" className="btn btn-secondary w-full">
                Back to Login
              </Link>
            </div>
          ) : (
            <>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              <p className="text-gray-600 mb-6 text-center">
                Enter your email address and we&apos;ll send you a link to reset
                your password.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label htmlFor="email" className="label">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="input"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="error-text">{errors.email.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-full"
                >
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>

              <p className="mt-6 text-center text-gray-600">
                <Link href="/login" className="text-primary-600 hover:underline">
                  Back to Login
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
