'use client';

import Image from 'next/image';
import Link from 'next/link';
import Header from './components/Header';

// Bone icon component for ratings
const BoneIcon = ({ filled = false, size = 24 }: { filled?: boolean; size?: number }) => (
  <Image
    src="/images/bone.png"
    alt="Bone rating"
    width={size}
    height={size}
    className={`transition-opacity ${filled ? "opacity-100" : "opacity-30"}`}
  />
);

// Review component with enhanced styling
const ReviewCard = ({ name, rating, comment, index }: { name: string; rating: number; comment: string; index: number }) => (
  <div 
    className={`bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 animate-fadeInUp stagger-${index + 1}`}
    style={{ animationFillMode: 'both' }}
  >
    <div className="flex items-center gap-1.5 mb-4">
      {[...Array(5)].map((_, i) => (
        <BoneIcon key={i} filled={i < rating} size={20} />
      ))}
    </div>
    <p className="text-gray-600 text-sm leading-relaxed mb-4">{comment}</p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-100 to-amber-100 flex items-center justify-center">
        <span className="text-lg">🐕</span>
      </div>
      <p className="text-gray-900 text-sm font-semibold">{name}</p>
    </div>
  </div>
);

// Feature card with enhanced styling
const FeatureCard = ({ 
  icon, 
  title, 
  description, 
  href,
  color
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  href: string;
  color: 'green' | 'amber';
}) => (
  <Link 
    href={href}
    className={`bg-white border border-gray-100 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden`}
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${color === 'green' ? 'from-green-50 to-transparent' : 'from-amber-50 to-transparent'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
    <div className="relative">
      <div className={`mb-5 ${color === 'green' ? 'text-green-700' : 'text-amber-600'} group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>
      <div className={`flex items-center gap-2 ${color === 'green' ? 'text-green-700' : 'text-amber-600'} font-medium text-sm`}>
        <span>Explore</span>
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  </Link>
);

export default function Home() {
  const reviews = [
    { name: 'Max', rating: 5, comment: 'SniffSync has been a game-changer! I\'ve made so many friends and I love exploring the sniff spots with my pack!' },
    { name: 'Bella', rating: 5, comment: 'The playdate feature is amazing. I\'ve met the most wonderful dogs and we have the best time playing together!' },
    { name: 'Charlie', rating: 5, comment: 'Beautiful app, easy to use, and I absolutely love it! The sniff spots are perfectly curated.' },
    { name: 'Luna', rating: 5, comment: 'Best dog social app out there! I\'ve never been happier. The community is fantastic!' },
    { name: 'Rocky', rating: 5, comment: 'The vetted profiles give me so much confidence. I\'ve found my best friend through SniffSync!' },
    { name: 'Daisy', rating: 5, comment: 'Such a thoughtful app. The bone rating system is my favorite part. Woof!' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-16">
          {/* Hero headline first */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight animate-fadeInUp">
            Where Dogs <span className="gradient-text">Connect</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10 animate-fadeInUp animation-delay-200">
            Discover premium sniff spots, book playdates, and build lasting friendships with other dogs.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fadeInUp animation-delay-400">
            <Link 
              href="/sniff-spots"
              className="bg-green-700 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-green-800 hover:shadow-lg hover:-translate-y-0.5 transition-all text-lg flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Explore Sniff Spots
            </Link>
            <Link 
              href="/playdates"
              className="bg-white border-2 border-amber-500 text-amber-600 px-8 py-4 rounded-2xl font-semibold hover:bg-amber-50 hover:shadow-lg hover:-translate-y-0.5 transition-all text-lg flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Find Play Dates
            </Link>
          </div>

          {/* Hero image */}
          <div className="relative w-[300px] h-[300px] mx-auto rounded-full overflow-hidden shadow-2xl ring-4 ring-white animate-float">
            <Image
              src="/images/splash.png"
              alt="SniffSync"
              width={300}
              height={300}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        {/* Features Section */}
        <section className="mb-24 mt-24">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Premium Features</h2>
            <p className="text-gray-500 text-lg">Everything you need to socialize and thrive</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <FeatureCard
              icon={
                <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
              title="Sniff Spots"
              description="Discover premium locations where dogs gather to socialize. See who's there in real-time and find the most popular spots."
              href="/sniff-spots"
              color="green"
            />
            <FeatureCard
              icon={
                <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
              title="Play Dates"
              description="Connect with other dogs and book playdates. Browse vetted profiles and find the perfect playmate."
              href="/playdates"
              color="amber"
            />
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mb-24">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <svg className="w-10 h-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Vetted Profiles</h4>
              <p className="text-gray-500 text-sm">All profiles are verified for safety and authenticity</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <svg className="w-10 h-10 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Real-Time Updates</h4>
              <p className="text-gray-500 text-sm">See who's at sniff spots right now, live</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <svg className="w-10 h-10 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Community Driven</h4>
              <p className="text-gray-500 text-sm">Built by dogs, for dogs</p>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="mb-24">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Dogs Are Saying</h2>
            <p className="text-gray-500 text-lg">See how much our community loves SniffSync</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <ReviewCard key={i} name={review.name} rating={review.rating} comment={review.comment} index={i} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-green-50 via-white to-amber-50 rounded-3xl p-12 md:p-16 text-center border border-gray-100 shadow-sm">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of dogs who are already connecting and making friends through SniffSync
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/sniff-spots"
              className="bg-green-700 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-green-800 hover:shadow-lg transition-all text-lg"
            >
              Explore Now
            </Link>
            <Link 
              href="/playdates"
              className="bg-white border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-50 hover:shadow-lg transition-all text-lg"
            >
              Find Friends
            </Link>
          </div>
        </section>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <Image
                src="/logo/Logo.png"
                alt="SniffSync Logo"
                width={120}
                height={36}
                className="object-contain"
              />
              <p className="text-gray-500 text-sm">© 2025 SniffSync. All rights reserved.</p>
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Terms</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
