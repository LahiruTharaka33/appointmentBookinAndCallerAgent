import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-surface-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-bold gradient-text">Glamour Studio</h1>
            <div className="flex items-center gap-3">
              <Link href="/dashboard" className="btn-ghost text-sm hidden sm:inline-flex">
                Dashboard
              </Link>
              <Link href="/booking" className="btn-primary text-sm">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent-200/20 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            Now accepting online bookings
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-surface-900 tracking-tight leading-tight animate-slide-up">
            Your Perfect Look,{" "}
            <span className="gradient-text">Just a Click Away</span>
          </h2>

          <p className="mt-6 text-lg sm:text-xl text-surface-600 max-w-2xl mx-auto leading-relaxed animate-slide-up">
            Book your next salon appointment in seconds. Choose from our expert stylists,
            premium services, and find the perfect time slot.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4 animate-slide-up">
            <Link
              href="/booking"
              className="btn-primary text-base py-3.5 px-8 shadow-glow"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book an Appointment
            </Link>
            <Link
              href="/dashboard"
              className="btn-secondary text-base py-3.5 px-8"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h3 className="text-3xl font-bold text-surface-900">Why Choose Us</h3>
            <p className="mt-3 text-surface-500 max-w-xl mx-auto">
              Everything you need for a seamless salon experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-interactive text-center group">
              <div className="w-14 h-14 mx-auto mb-5 bg-primary-50 rounded-2xl flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                <svg className="w-7 h-7 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-surface-900">Wide Range of Services</h4>
              <p className="mt-2 text-surface-500 text-sm leading-relaxed">
                From precision cuts to vibrant colors, deep treatments and elegant updos.
              </p>
            </div>

            <div className="card-interactive text-center group">
              <div className="w-14 h-14 mx-auto mb-5 bg-accent-50 rounded-2xl flex items-center justify-center group-hover:bg-accent-100 transition-colors">
                <svg className="w-7 h-7 text-accent-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-surface-900">Expert Stylists</h4>
              <p className="mt-2 text-surface-500 text-sm leading-relaxed">
                Our experienced team brings creativity and precision to every appointment.
              </p>
            </div>

            <div className="card-interactive text-center group">
              <div className="w-14 h-14 mx-auto mb-5 bg-green-50 rounded-2xl flex items-center justify-center group-hover:bg-green-100 transition-colors">
                <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-surface-900">Instant Booking</h4>
              <p className="mt-2 text-surface-500 text-sm leading-relaxed">
                Real-time availability. Pick your service, time, and stylist in minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-100 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-sm text-surface-500">Glamour Studio Booking System</span>
          <div className="flex gap-6">
            <Link href="/booking" className="text-sm text-surface-500 hover:text-primary-600 transition-colors">
              Book
            </Link>
            <Link href="/dashboard" className="text-sm text-surface-500 hover:text-primary-600 transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
