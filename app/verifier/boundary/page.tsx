import type { Metadata } from 'next';
import Link from 'next/link';
import { BoundaryVisualizer } from '@/components/organisms/BoundaryVisualizer';

export const metadata: Metadata = {
  title: 'Drone Flight Log Boundary Verification | FarmCredit',
  description:
    'Upload a KML or GeoJSON drone flight log to map plot polygon boundaries and verify the plot perimeter before anchoring its commitment on Stellar.',
};

/**
 * Verifier-facing route for the drone flight-log parser/visualizer
 * (issue #1932). The `BoundaryVisualizer` organism and `lib/geo/flightLogParser`
 * landed earlier but were not reachable from any route; this page wires them
 * into the verifier workflow next to the verification queue.
 */
export default function VerifierBoundaryPage() {
  return (
    <main className="min-h-screen bg-background px-3 pb-16 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="flex flex-col gap-2">
          <Link
            href="/verifier/queue"
            className="text-sm font-medium text-muted-foreground underline-offset-4 hover:underline"
          >
            ← Back to verification queue
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">
            Drone Flight Log Boundary Verification
          </h1>
          <p className="max-w-3xl text-muted-foreground">
            Upload a KML or GeoJSON drone flight log to map the surveyed polygon boundary, check its
            area and perimeter, and prepare the deterministic perimeter commitment for Stellar
            verification.
          </p>
        </header>
        <BoundaryVisualizer />
      </div>
    </main>
  );
}
