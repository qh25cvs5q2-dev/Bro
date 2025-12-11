import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { apiClient } from './api';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required');
        }

        try {
          const response = await apiClient.login(credentials.email, credentials.password);
          
          if (response.user && response.accessToken) {
            return {
              id: response.user.id.toString(),
              email: response.user.email,
              name: `${response.user.first_name || ''} ${response.user.last_name || ''}`.trim() || response.user.email,
              accessToken: response.accessToken,
              refreshToken: response.refreshToken,
            };
          }
          
          return null;
        } catch (error) {
          throw new Error((error as Error).message);
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = (user as any).accessToken;
        token.refreshToken = (user as any).refreshToken;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        (session as any).accessToken = token.accessToken;
        (session as any).refreshToken = token.refreshToken;
        
        if (typeof window !== 'undefined') {
          apiClient.setTokens(
            token.accessToken as string,
            token.refreshToken as string
          );
        }
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 7 * 24 * 60 * 60,
  },
  secret: process.env.NEXTAUTH_SECRET,
};
