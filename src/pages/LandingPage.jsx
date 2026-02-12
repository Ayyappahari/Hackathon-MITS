import { Link } from "react-router-dom";
import LandingNavbar from "../components/landing/LandingNavbar";
import Illustration from "../assets/images/deadline-stress.png";


function LandingPage() {
  return (
    <div className="min-h-screen bg-white">

      <LandingNavbar />

      {/* HERO */}
      <section className="bg-gradient-to-br from-blue-100 via-blue-50 to-indigo-100 pt-32 pb-40">
        <div className="max-w-7xl mx-auto px-6">

          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-10 md:p-16 grid md:grid-cols-2 gap-10 items-center">

            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Stay Ahead of Every Deadline
              </h1>

              <p className="text-gray-600 mb-8">
                Smart task tracking that highlights urgency and helps students stay stress-free.
              </p>

              <div className="flex gap-4">
                <Link
                  to="/auth"
                  className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition shadow-md"
                >
                  Get Started
                </Link>

                <a
                  href="#features"
                  className="border border-gray-300 px-6 py-3 rounded-full hover:bg-gray-100 transition"
                >
                  View Features
                </a>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl h-72 flex items-center justify-center text-gray-500 shadow-inner">
              Spline 3D Here
            </div>

          </div>

        </div>
      </section>


      {/* ABOUT / WHY */}
      <section id="about" className="-mt-24 py-24 bg-white rounded-t-[60px] shadow-inner">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl h-56 shadow-md overflow-hidden">
            <img
                src={Illustration}
                alt="Student overwhelmed with deadlines"
                className="w-full h-full object-cover"
            />
            </div>
          <div>
            <h2 className="text-3xl font-semibold mb-4">
              Why Deadline Guardian?
            </h2>

            <p className="text-gray-600">
              Students often juggle multiple deadlines. Our system organizes tasks,
              highlights urgency levels, and ensures nothing slips through.
            </p>
          </div>

          


        </div>
      </section>


      {/* FEATURES */}
      <section id="features" className="py-24 bg-blue-50">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-semibold mb-14">
            Key Features
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="font-semibold mb-2">Smart Urgency Tracking</h3>
              <p className="text-sm text-gray-600">
                Highlights urgent and overdue deadlines automatically.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="font-semibold mb-2">Visual Dashboard</h3>
              <p className="text-sm text-gray-600">
                Clean categorized overview of workload.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="font-semibold mb-2">Stress Reduction</h3>
              <p className="text-sm text-gray-600">
                Prevent last-minute panic and missed submissions.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* CALL TO ACTION */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-6">
            Ready to Never Miss a Deadline?
          </h2>

          <p className="mb-8 text-blue-100">
            Join students who manage time smarter and stress less.
          </p>

          <Link
            to="/dashboard"
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Start Using Deadline Guardian
          </Link>

        </div>
      </section>


      {/* FOOTER */}
      <footer id="contact" className="bg-gray-900 text-gray-400 py-14">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center md:text-left">

          <div>
            <h3 className="text-white font-semibold mb-3">
              Deadline Guardian
            </h3>
            <p className="text-sm">
              Built for hackathons and student productivity.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Links</h3>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#features" className="hover:text-white">Features</a>
              <a href="#about" className="hover:text-white">About</a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Connect</h3>
            <div className="flex flex-col gap-2 text-sm">
              <a href="https://github.com/Ayyappahari/Hackathon-MITS.git" target="_blank">GitHub</a>
              <a href="mailto:test@email.com">Contact</a>
            </div>
          </div>

        </div>

        <p className="text-center text-sm mt-10 text-gray-500">
          © 2026 Deadline Guardian
        </p>
      </footer>

    </div>
  );
}

export default LandingPage;
