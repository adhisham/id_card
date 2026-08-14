import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-ocean-950 px-4 text-center">
      <p className="font-mono text-xs text-coral-500">404</p>
      <h1 className="mt-2 font-display text-2xl font-bold text-sand-100">Not Found</h1>
      <p className="mt-2 font-mono text-sm text-sand-100/50">
        This share link may have expired or doesn&apos;t exist.
      </p>
      <Link
        href="/builder"
        className="mt-6 rounded-md bg-coral-500 px-6 py-3 font-mono text-sm font-semibold uppercase text-white hover:bg-coral-400"
      >
        Create Your ID
      </Link>
    </div>
  );
}
