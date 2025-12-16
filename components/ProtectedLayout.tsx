import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/nextjs';

interface ProtectedLayoutProps {
  children: React.ReactNode;
}

export default function ProtectedLayout({ children }: ProtectedLayoutProps) {
  return (
    <>
      <SignedIn>
        <div className="min-h-screen bg-gray-50">
          {children}
        </div>
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}
