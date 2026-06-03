import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-bold text-primary-700">Salon Booking</h1>
            <div className="flex gap-4">
              <Link href="/booking" className="btn-primary">
                Book Now
              </Link>
              <Link href="/dashboard" className="btn-secondary">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Welcome to Our Salon
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Book your next appointment online. Choose from our wide range of
            services and find a time that works for you.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/booking"
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors"
            >
              Book an Appointment
            </Link>
            <Link
              href="/dashboard"
              className="bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8 rounded-lg text-lg border border-gray-300 transition-colors"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card text-center">
            <div className="text-4xl mb-4">💇</div>
            <h3 className="text-lg font-semibold">Wide Range of Services</h3>
            <p className="mt-2 text-gray-600">
              From haircuts to coloring, we offer everything you need.
            </p>
          </div>
          <div className="card text-center">
            <div className="text-4xl mb-4">👨‍💼</div>
            <h3 className="text-lg font-semibold">Expert Staff</h3>
            <p className="mt-2 text-gray-600">
              Our experienced stylists are here to make you look your best.
            </p>
          </div>
          <div className="card text-center">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-lg font-semibold">Easy Booking</h3>
            <p className="mt-2 text-gray-600">
              Book online in minutes. Choose your service, stylist, and time.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
