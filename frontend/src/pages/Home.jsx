import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Droplets, Zap, Hammer, Paintbrush, Wind, Brush, Star, ArrowRight, CheckCircle } from 'lucide-react';
import API from '../api/axios';
import TechnicianCard from '../components/TechnicianCard';
import LoadingSpinner from '../components/LoadingSpinner';

const CATEGORIES = [
  { name: 'Plumber', icon: Droplets, color: 'from-blue-400 to-blue-600' },
  { name: 'Electrician', icon: Zap, color: 'from-yellow-400 to-yellow-600' },
  { name: 'Carpenter', icon: Hammer, color: 'from-amber-400 to-amber-600' },
  { name: 'Painter', icon: Paintbrush, color: 'from-pink-400 to-pink-600' },
  { name: 'AC Repair', icon: Wind, color: 'from-cyan-400 to-cyan-600' },
  { name: 'Cleaner', icon: Brush, color: 'from-green-400 to-green-600' },
];

const TESTIMONIALS = [
  { name: 'Rohit Mehta', location: 'Mumbai', rating: 5, comment: 'Found an excellent plumber within minutes. Very professional and fixed everything perfectly!', avatar: 'R' },
  { name: 'Sneha Iyer', location: 'Bangalore', rating: 5, comment: 'The electrician was punctual, skilled, and very reasonable. Highly recommend FixItNow!', avatar: 'S' },
  { name: 'Arjun Kapoor', location: 'Delhi', rating: 5, comment: 'Best platform for home repair. The AC technician did a fantastic job. Will use again!', avatar: 'A' },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Search & Filter', desc: 'Browse verified technicians by service type, location, and ratings to find your perfect match.', icon: Search },
  { step: '02', title: 'Book Instantly', desc: 'Select your preferred date and time. Fill in the details and confirm your booking in seconds.', icon: CheckCircle },
  { step: '03', title: 'Get It Fixed', desc: 'Your technician arrives on time, gets the job done, and you pay only after satisfaction.', icon: Star },
];

const Home = () => {
  const navigate = useNavigate();
  const [searchService, setSearchService] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [featuredTechs, setFeaturedTechs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await API.get('/technicians?sort=rating&limit=3');
        setFeaturedTechs(data.data || []);
      } catch {
        setFeaturedTechs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchService) params.set('specialization', searchService);
    if (searchLocation) params.set('location', searchLocation);
    navigate(`/technicians?${params.toString()}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-dark-DEFAULT via-dark-800 to-dark-700 text-white overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-700/20 rounded-full blur-3xl" />
          <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-500/20 border border-primary-500/30 px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
              <span className="text-primary-300 text-sm font-medium">Trusted by 10,000+ Homeowners</span>
            </div>

            <h1 className="font-heading text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Find Trusted<br />
              <span className="text-primary-400">Home Repair</span><br />
              Experts Near You
            </h1>
            <p className="text-lg text-gray-300 mb-10 max-w-2xl">
              Connect with skilled, verified technicians for all your home repair needs.
              Fast booking, transparent pricing, satisfaction guaranteed.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 bg-white/10 backdrop-blur-sm border border-white/20 p-2 rounded-2xl">
              <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 py-3">
                <Search size={18} className="text-gray-400 shrink-0" />
                <select
                  value={searchService}
                  onChange={e => setSearchService(e.target.value)}
                  className="flex-1 text-gray-700 text-sm font-medium bg-transparent outline-none"
                >
                  <option value="">All Services</option>
                  {['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cleaner', 'AC Repair', 'Mason', 'Welder', 'Pest Control', 'Locksmith'].map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 py-3">
                <MapPin size={18} className="text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Enter city or area..."
                  value={searchLocation}
                  onChange={e => setSearchLocation(e.target.value)}
                  className="flex-1 text-sm text-gray-700 outline-none"
                />
              </div>
              <button type="submit" className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3 rounded-xl transition-colors shadow-lg whitespace-nowrap">
                Search Now
              </button>
            </form>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mt-10">
              {[
                { value: '500+', label: 'Verified Experts' },
                { value: '10K+', label: 'Happy Customers' },
                { value: '4.8★', label: 'Average Rating' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading mb-3">Browse by Service</h2>
            <p className="text-gray-500">Find the right professional for any home repair job</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {CATEGORIES.map(({ name, icon: Icon, color }) => (
              <button
                key={name}
                onClick={() => navigate(`/technicians?specialization=${name}`)}
                className="flex flex-col items-center gap-3 p-4 rounded-2xl hover:shadow-lg transition-all duration-300 group hover:-translate-y-1 bg-gray-50 hover:bg-white"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon size={24} className="text-white" />
                </div>
                <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading mb-3">How It Works</h2>
            <p className="text-gray-500">Get your home repaired in 3 simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((item, i) => (
              <div key={i} className="relative text-center group">
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-3/4 w-1/2 h-0.5 bg-gradient-to-r from-primary-300 to-gray-200" />
                )}
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl flex items-center justify-center mx-auto mb-5 shadow-xl shadow-primary-200 group-hover:scale-110 transition-transform">
                  <item.icon size={32} className="text-white" />
                </div>
                <div className="text-5xl font-black text-gray-100 font-heading mb-1 -mt-4 ml-16">{item.step}</div>
                <h3 className="font-heading font-bold text-lg text-dark-DEFAULT mb-2 -mt-8">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Technicians */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="section-heading mb-1">Top Rated Experts</h2>
              <p className="text-gray-500">Highly rated, verified professionals</p>
            </div>
            <button
              onClick={() => navigate('/technicians')}
              className="hidden sm:flex items-center gap-2 text-primary-500 hover:text-primary-600 font-semibold text-sm transition-colors"
            >
              View All <ArrowRight size={16} />
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
          ) : (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {featuredTechs.map(tech => <TechnicianCard key={tech._id} technician={tech} />)}
              {featuredTechs.length === 0 && (
                <div className="col-span-3 text-center py-12 text-gray-400">
                  No verified technicians yet. Run the seed script to populate data.
                </div>
              )}
            </div>
          )}

          <div className="text-center mt-8">
            <button onClick={() => navigate('/technicians')} className="btn-primary inline-flex items-center gap-2">
              View All Technicians <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-dark-DEFAULT to-dark-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">What Our Customers Say</h2>
            <p className="text-gray-400">Real reviews from real homeowners</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/15 transition-colors">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-200 text-sm leading-relaxed mb-5">"{t.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Your Home Fixed?
          </h2>
          <p className="text-primary-100 mb-8">
            Join thousands of happy homeowners who trust FixItNow for all their repair needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/technicians')} className="bg-white text-primary-600 font-bold px-8 py-3.5 rounded-xl hover:bg-gray-100 transition-colors shadow-lg">
              Find a Technician
            </button>
            <button onClick={() => navigate('/register?role=technician')} className="border-2 border-white text-white font-bold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-colors">
              Join as Technician
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
