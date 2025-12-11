import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold mb-6 text-gray-900">
          Welcome to Marketplace
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A secure platform for buying and selling with user authentication,
          profiles, and ratings.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/register" className="btn btn-primary text-lg px-8 py-3">
            Get Started
          </Link>
          <Link href="/login" className="btn btn-secondary text-lg px-8 py-3">
            Sign In
          </Link>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">Secure Authentication</h3>
            <p className="text-gray-600">
              JWT-based authentication with bcrypt password hashing and refresh tokens
            </p>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">User Profiles</h3>
            <p className="text-gray-600">
              Manage your profile, view ratings, and track your listings
            </p>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">Password Reset</h3>
            <p className="text-gray-600">
              Secure password recovery flow with token-based verification
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
