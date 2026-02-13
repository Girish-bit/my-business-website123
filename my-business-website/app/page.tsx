export default function Home() {
  return (
    <main className="min-h-screen font-sans">

      {/* Hero Section */}
      <section className="bg-blue-900 text-white text-center py-32">
        <h1 className="text-5xl font-bold">My Business</h1>
        <p className="mt-6 text-lg">
          We provide professional solutions to grow your company.
        </p>
        <button className="mt-8 bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">
          Contact Us
        </button>
      </section>

      {/* Services Section */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold">Our Services</h2>

        <div className="mt-10 flex justify-center gap-10">
          <div>
            <h3 className="text-xl font-semibold">Consulting</h3>
            <p>Professional business guidance.</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Marketing</h3>
            <p>Grow your brand and customers.</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Development</h3>
            <p>Modern digital solutions.</p>
          </div>
        </div>
      </section>

    </main>
  );
}
