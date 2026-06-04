import Link from "next/link";
import BookingForm from "@/components/booking/booking-form";

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-surface-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-surface-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-14 items-center">
            <Link href="/" className="text-lg font-bold gradient-text">
              Glamour Studio
            </Link>
            <Link href="/dashboard" className="btn-ghost text-sm">
              <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="mb-6">
          <h2 className="section-title">Book an Appointment</h2>
          <p className="text-surface-500 mt-1">Select your service and preferred time</p>
        </div>
        <div className="card">
          <BookingForm />
        </div>
      </main>
    </div>
  );
}
