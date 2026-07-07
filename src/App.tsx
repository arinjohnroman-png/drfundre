import React from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Calendar,
  MessageCircle,
  ChevronRight,
  Star,
  Shield,
  Smile } from
'lucide-react';
export function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Top Bar */}
      <div className="bg-blue-800 text-white py-2 px-4 text-sm">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <a
              href="tel:+27219040076"
              className="flex items-center gap-1.5 hover:text-blue-200 transition-colors">
              
              <Phone size={14} />
              <span>+27 21 904 0076</span>
            </a>
            <a
              href="https://wa.me/27798855388"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-green-300 transition-colors">
              
              <MessageCircle size={14} />
              <span>+27 79 885 5388</span>
            </a>
          </div>
          <div className="flex items-center gap-1.5 text-blue-100">
            <MapPin size={14} />
            <span className="hidden sm:inline">
              52 Stratford Ave, Eersterivier
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src="/image.png"
              alt="Dr F Undre Dental Studio Logo"
              className="h-16 object-contain" />
            
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <a href="#home" className="hover:text-blue-700 transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-blue-700 transition-colors">
              About
            </a>
            <a
              href="#services"
              className="hover:text-blue-700 transition-colors">
              
              Services
            </a>
            <a
              href="#contact"
              className="hover:text-blue-700 transition-colors">
              
              Contact
            </a>
          </div>
          <a
            href="https://wa.me/27798855388"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-sm hover:shadow-md">
            
            <MessageCircle size={18} />
            WhatsApp Us
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-blue-50/50 z-0"></div>
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold mb-6">
              Welcome to our practice
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Your Smile is Our{' '}
              <span className="text-blue-700">Top Priority</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto md:mx-0">
              Dr F Undre Dental Studio provides comprehensive, compassionate
              dental care for the whole family in a comfortable and modern
              environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="https://wa.me/27798855388"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3.5 rounded-lg font-medium transition-all shadow-md hover:shadow-lg text-lg">
                
                <Calendar size={20} />
                Book Appointment
              </a>
              <a
                href="tel:+27219040076"
                className="flex items-center justify-center gap-2 bg-white border-2 border-slate-200 hover:border-blue-700 hover:text-blue-700 text-slate-700 px-6 py-3.5 rounded-lg font-medium transition-all text-lg">
                
                <Phone size={20} />
                Call Office
              </a>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none relative">
            <div className="aspect-square rounded-full bg-blue-100 absolute -inset-4 z-0 opacity-50 blur-3xl"></div>
            <img
              src="/image-1.png"
              alt="Dentist showing a patient their dental X-ray"
              className="relative z-10 rounded-2xl shadow-xl w-full object-cover aspect-[4/3]" />
            
          </div>
        </div>
      </section>

      {/* About the Doctor */}
      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 w-full order-2 md:order-1">
            <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold mb-4">
              Meet Your Dentist
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Dr Farhaana Undre
            </h2>
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              Dr Farhaana Undre is a dental surgeon who graduated with a BChD
              degree from the University of the Western Cape.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Dr Undre prides herself on offering professional yet friendly and
              gentle services to the entire family.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none order-1 md:order-2">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Bright, modern dental practice reception area"
              className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]" />
            
          </div>
        </div>
      </section>

      {/* Features/Services */}
      <section id="services" className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We are dedicated to providing the highest quality dental care in a
              relaxing and safe environment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-6">
                <Shield size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Expert Care
              </h3>
              <p className="text-slate-600">
                Led by Dr F Undre, our team brings years of experience and
                dedication to your oral health and well-being.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-6">
                <Smile size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Gentle Dentistry
              </h3>
              <p className="text-slate-600">
                We understand dental anxiety. Our approach focuses on pain-free,
                comfortable treatments for all ages.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-6">
                <Star size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Modern Facility
              </h3>
              <p className="text-slate-600">
                Equipped with the latest dental technology to ensure accurate
                diagnoses and effective treatments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Info Section */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-blue-800 rounded-3xl overflow-hidden shadow-xl flex flex-col lg:flex-row">
            <div className="flex-1 p-8 md:p-12 text-white">
              <h2 className="text-3xl font-bold mb-8">Visit Our Studio</h2>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-700/50 p-3 rounded-lg mt-1">
                    <MapPin size={24} className="text-blue-200" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Location</h4>
                    <p className="text-blue-100 leading-relaxed">
                      52 Stratford Avenue
                      <br />
                      Beverley Park
                      <br />
                      Eersterivier
                      <br />
                      South Africa, 7100
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-700/50 p-3 rounded-lg mt-1">
                    <Clock size={24} className="text-blue-200" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      Operating Hours
                    </h4>
                    <ul className="text-blue-100 space-y-1">
                      <li className="flex justify-between w-48">
                        <span>Monday</span> <span>9 am – 5 pm</span>
                      </li>
                      <li className="flex justify-between w-48">
                        <span>Tuesday</span> <span>9 am – 5 pm</span>
                      </li>
                      <li className="flex justify-between w-48">
                        <span>Wednesday</span> <span>9 am – 5 pm</span>
                      </li>
                      <li className="flex justify-between w-48">
                        <span>Thursday</span> <span>9 am – 5 pm</span>
                      </li>
                      <li className="flex justify-between w-48">
                        <span>Friday</span> <span>9 am – 5 pm</span>
                      </li>
                      <li className="flex justify-between w-48 text-blue-300">
                        <span>Saturday</span> <span>Closed</span>
                      </li>
                      <li className="flex justify-between w-48 text-blue-300">
                        <span>Sunday</span> <span>Closed</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-700/50 p-3 rounded-lg mt-1">
                    <Phone size={24} className="text-blue-200" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Contact</h4>
                    <div className="space-y-2 text-blue-100">
                      <p className="flex items-center gap-2">
                        <span className="font-medium">Landline:</span>
                        <a
                          href="tel:+27219040076"
                          className="hover:text-white transition-colors">
                          
                          +27 21 904 0076
                        </a>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="font-medium">WhatsApp:</span>
                        <a
                          href="https://wa.me/27798855388"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-green-400 transition-colors">
                          
                          +27 79 885 5388
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 min-h-[400px] relative">
              {/* Map Placeholder - In a real app, use an iframe or map component */}
              <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
                <div className="text-center p-6">
                  <MapPin size={48} className="mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600 font-medium">
                    52 Stratford Avenue, Beverley Park
                  </p>
                  <a
                    href="https://maps.google.com/?q=52+Stratford+Avenue,+Beverley+Park,+Eersterivier,+South+Africa,+7100"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-blue-700 font-medium hover:underline">
                    
                    Open in Google Maps <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="bg-white p-2 rounded-lg inline-block">
              <img
                src="/image.png"
                alt="Dr F Undre Dental Studio Logo"
                className="h-10 object-contain" />
              
            </div>
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} Dr F Undre Dental Studio. All rights
              reserved.
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://wa.me/27798855388"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors"
              aria-label="WhatsApp">
              
              <MessageCircle size={20} />
            </a>
            <a
              href="tel:+27219040076"
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
              aria-label="Call Office">
              
              <Phone size={20} />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/27798855388"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all flex items-center justify-center group"
        aria-label="Chat on WhatsApp">
        
        <MessageCircle size={28} />
        <span className="absolute right-full mr-4 bg-white text-slate-800 text-sm font-medium py-2 px-4 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with us!
        </span>
      </a>
    </div>);

}