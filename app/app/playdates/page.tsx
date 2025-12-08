'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '../components/Header';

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

// Dog profile card with enhanced styling
const DogProfileCard = ({ 
  name, 
  breed, 
  age, 
  isVetted, 
  image, 
  rating,
  onViewProfile,
  index
}: { 
  name: string; 
  breed: string; 
  age: number; 
  isVetted: boolean; 
  image: string;
  rating: number;
  onViewProfile: () => void;
  index: number;
}) => (
  <div 
    className={`bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group animate-fadeInUp`}
    style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'both' }}
    onClick={onViewProfile}
  >
    <div className="relative h-64 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      <Image
        src={image}
        alt={name}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
      {isVetted && (
        <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-400 to-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md z-10 flex items-center gap-1">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Vetted
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
    <div className="p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-bold text-gray-900">{name}</h3>
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <BoneIcon key={i} filled={i < rating} size={18} />
          ))}
        </div>
      </div>
      <p className="text-gray-500 text-sm mb-4">{breed} • {age} years old</p>
      <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
        View Profile
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
);

export default function PlayDatesPage() {
  const searchParams = useSearchParams();
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVetted, setFilterVetted] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const dogProfiles = [
    { id: '1', name: 'Max', breed: 'Golden Retriever', age: 3, isVetted: true, rating: 5, image: '/images/1.png', bio: 'Friendly and energetic! Love playing fetch and making new friends. Always up for an adventure in the park.' },
    { id: '2', name: 'Bella', breed: 'French Bulldog', age: 2, isVetted: true, rating: 5, image: '/images/2.png', bio: 'Sweet and playful pup who loves socializing. Great with dogs of all sizes and ages!' },
    { id: '3', name: 'Charlie', breed: 'Border Collie', age: 4, isVetted: true, rating: 4, image: '/images/3.png', bio: 'Active and intelligent. Enjoys long walks and interactive games. Very well-trained and friendly.' },
    { id: '4', name: 'Luna', breed: 'Husky', age: 2, isVetted: false, rating: 5, image: '/images/4.png', bio: 'Adventurous spirit with lots of energy. Loves exploring new places and meeting new friends.' },
    { id: '5', name: 'Rocky', breed: 'German Shepherd', age: 5, isVetted: false, rating: 4, image: '/images/5.png', bio: 'Loyal and protective. Great with other dogs and loves outdoor activities.' },
    { id: '6', name: 'Daisy', breed: 'Beagle', age: 3, isVetted: false, rating: 5, image: '/images/6.png', bio: 'Curious and friendly. Always sniffing around for new adventures and playmates!' },
  ];

  // Handle URL params for deep linking from sniff spots
  useEffect(() => {
    const profileId = searchParams.get('profile');
    if (profileId) {
      setSelectedProfile(profileId);
    }
  }, [searchParams]);

  // Filter profiles based on search and filters
  const filteredProfiles = dogProfiles.filter(profile => {
    const matchesSearch = profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         profile.breed.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVetted = !filterVetted || profile.isVetted;
    return matchesSearch && matchesVetted;
  });

  const handleBooking = () => {
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Play Dates
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Connect with other dogs and book your next adventure
          </p>
        </div>

        {selectedProfile ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-10 shadow-sm animate-fadeIn">
            {(() => {
              const profile = dogProfiles.find(p => p.id === selectedProfile);
              if (!profile) return null;
              return (
                <>
                  <button
                    onClick={() => setSelectedProfile(null)}
                    className="mb-6 text-gray-500 hover:text-gray-900 flex items-center gap-2 font-medium transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Profiles
                  </button>
                  <div className="grid md:grid-cols-2 gap-10">
                    <div>
                      <div className="relative h-80 md:h-96 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl mb-6 overflow-hidden shadow-inner">
                        <Image
                          src={profile.image}
                          alt={profile.name}
                          fill
                          className="object-cover"
                        />
                        {profile.isVetted && (
                          <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-400 to-amber-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg flex items-center gap-1.5">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            Vetted
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <BoneIcon key={i} filled={i < profile.rating} />
                        ))}
                        <span className="text-gray-500 text-sm ml-2">({profile.rating}.0)</span>
                      </div>
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h2>
                      <p className="text-gray-600 mb-4 flex items-center gap-2">
                        <span>{profile.breed}</span>
                        <span className="text-gray-300">•</span>
                        <span>{profile.age} years old</span>
                      </p>
                      <p className="text-gray-700 leading-relaxed mb-8 text-lg">{profile.bio}</p>
                      
                      <div className="space-y-8">
                        {/* Booking Form */}
                        <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
                          <label className="block text-sm font-bold text-green-800 mb-4 flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Book a Playdate
                          </label>
                          {bookingSuccess ? (
                            <div className="text-center py-6">
                              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                              <p className="text-green-800 font-semibold">Playdate Requested!</p>
                              <p className="text-green-600 text-sm mt-1">We'll notify {profile.name} about your request</p>
                            </div>
                          ) : (
                            <>
                              <div className="grid grid-cols-2 gap-3 mb-3">
                                <input
                                  type="date"
                                  min={new Date().toISOString().split('T')[0]}
                                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                                />
                                <input
                                  type="time"
                                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                                />
                              </div>
                              <input
                                type="text"
                                placeholder="Location"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                              />
                              <select
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                              >
                                <option value="">Select Duration</option>
                                <option value="30">30 minutes</option>
                                <option value="60">1 hour</option>
                                <option value="90">1.5 hours</option>
                                <option value="120">2 hours</option>
                                <option value="180">3 hours</option>
                              </select>
                              <button 
                                onClick={handleBooking}
                                className="w-full bg-green-700 text-white py-3.5 rounded-xl font-semibold hover:bg-green-800 transition-colors flex items-center justify-center gap-2"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                Request Playdate
                              </button>
                            </>
                          )}
                        </div>

                        {/* Review Section */}
                        <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
                          <label className="block text-sm font-bold text-amber-800 mb-4 flex items-center gap-2">
                            <Image src="/images/bone.png" alt="Bone" width={20} height={20} />
                            Give a Dog a Bone
                          </label>
                          <div className="flex items-center gap-3 mb-4">
                            {[...Array(5)].map((_, i) => (
                              <button
                                key={i}
                                onMouseEnter={() => setHoverRating(i + 1)}
                                onMouseLeave={() => setHoverRating(0)}
                                onClick={() => setRating(i + 1)}
                                className="transition-transform hover:scale-125 focus:scale-125"
                                aria-label={`Rate ${i + 1} bone${i > 0 ? 's' : ''}`}
                              >
                                <BoneIcon filled={i < (hoverRating || rating)} size={32} />
                              </button>
                            ))}
                            {rating > 0 && (
                              <span className="text-amber-700 text-sm font-medium ml-2">{rating} / 5 bones</span>
                            )}
                          </div>
                          <textarea
                            placeholder="Write a review..."
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none bg-white"
                            rows={3}
                          />
                          <button className="bg-amber-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-amber-700 transition-colors">
                            Submit Review
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        ) : (
          <>
            {/* Search and Filters */}
            <div className="mb-8 flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search by name or breed..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white shadow-sm"
                />
              </div>
              <button
                onClick={() => setFilterVetted(!filterVetted)}
                className={`px-6 py-3.5 rounded-xl font-medium transition-all flex items-center gap-2 shadow-sm ${
                  filterVetted 
                    ? 'bg-amber-500 text-white hover:bg-amber-600' 
                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Vetted Only
              </button>
            </div>

            {/* Results count */}
            <p className="text-gray-500 text-sm mb-6">
              {filteredProfiles.length} {filteredProfiles.length === 1 ? 'profile' : 'profiles'} found
            </p>

            {/* Profile Grid */}
            {filteredProfiles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProfiles.map((profile, index) => (
                  <DogProfileCard
                    key={profile.id}
                    name={profile.name}
                    breed={profile.breed}
                    age={profile.age}
                    isVetted={profile.isVetted}
                    image={profile.image}
                    rating={profile.rating}
                    onViewProfile={() => setSelectedProfile(profile.id)}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No dogs found</h3>
                <p className="text-gray-500">Try adjusting your search or filters</p>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
