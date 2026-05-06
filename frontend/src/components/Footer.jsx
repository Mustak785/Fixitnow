import { Link } from 'react-router-dom';
import { Wrench, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-DEFAULT text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center">
                <Wrench size={20} className="text-white" />
              </div>
              <span className="font-heading font-bold text-xl">
                FixIt<span className="text-primary-500">Now</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted platform for finding skilled home repair professionals. Fast, reliable, and affordable.
            </p>
            <div className="flex gap-3 mt-5">
              {[ExternalLink, ExternalLink, ExternalLink, ExternalLink].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 bg-white/10 hover:bg-primary-500 rounded-lg flex items-center justify-center transition-colors">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Services</h4>
            <ul className="space-y-2.5">
              {['Plumbing', 'Electrical', 'Carpentry', 'Painting', 'AC Repair', 'Cleaning'].map(s => (
                <li key={s}>
                  <Link to={`/technicians?specialization=${s}`} className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Find Technicians', to: '/technicians' },
                { label: 'Sign In', to: '/login' },
                { label: 'Register', to: '/register' },
                { label: 'Register as Technician', to: '/register?role=technician' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 text-gray-400 text-sm">
                <Mail size={15} className="text-primary-400 shrink-0" />
                support@fixitnow.com
              </li>
              <li className="flex items-center gap-2.5 text-gray-400 text-sm">
                <Phone size={15} className="text-primary-400 shrink-0" />
                +91 1800-FIX-NOW
              </li>
              <li className="flex items-center gap-2.5 text-gray-400 text-sm">
                <MapPin size={15} className="text-primary-400 shrink-0" />
                Mumbai, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">© 2024 FixItNow. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
