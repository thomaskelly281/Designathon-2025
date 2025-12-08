'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import Header from '../components/Header';

// Bone icon component for ratings
const BoneIcon = ({ filled = false }: { filled?: boolean }) => (
  <Image
    src="/images/bone.png"
    alt="Bone rating"
    width={14}
    height={14}
    className={`transition-opacity ${filled ? "opacity-100" : "opacity-30"}`}
  />
);

// Small profile card for "Currently Here" - now clickable
const SmallProfileCard = ({ 
  id,
  name, 
  breed, 
  image, 
  rating,
  isVetted
}: { 
  id: string;
  name: string; 
  breed: string; 
  image: string;
  rating: number;
  isVetted?: boolean;
}) => (
  <Link 
    href={`/playdates?profile=${id}`}
    className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 block"
  >
    <div className="relative h-28 overflow-hidden">
      <Image
        src={image}
        alt={name}
        fill
        className="object-cover"
      />
      {isVetted && (
        <div className="absolute top-2 right-2 bg-gradient-to-r from-amber-400 to-amber-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold shadow-md z-10">
          ✓
        </div>
      )}
    </div>
    <div className="p-3">
      <h4 className="text-sm font-semibold text-gray-900 mb-0.5">{name}</h4>
      <p className="text-xs text-gray-500 mb-1">{breed}</p>
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <BoneIcon key={i} filled={i < rating} />
        ))}
      </div>
    </div>
  </Link>
);

// Sniff spot marker with better tap target
const SniffSpotMarker = ({ 
  name, 
  top, 
  left, 
  onClick,
  isSelected,
  dogCount
}: { 
  name: string; 
  top: number; 
  left: number; 
  onClick: () => void;
  isSelected?: boolean;
  dogCount: number;
}) => (
  <div
    className="absolute cursor-pointer group"
    style={{ top: `${top}%`, left: `${left}%`, transform: 'translate(-50%, -50%)' }}
    onClick={onClick}
  >
    <div className="relative">
      {/* Larger tap target */}
      <div className="absolute -inset-4 rounded-full"></div>
      
      {/* Pulse animation for active spots */}
      <div className={`absolute inset-0 w-10 h-10 -m-2 bg-green-500 rounded-full animate-ping opacity-20 ${dogCount > 0 ? 'block' : 'hidden'}`}></div>
      
      {/* Main marker */}
      <div className={`w-6 h-6 bg-green-700 rounded-full border-4 border-white shadow-lg transition-all duration-200 ${isSelected ? 'scale-150 ring-4 ring-green-200' : 'group-hover:scale-125'}`}></div>
      
      {/* Dog count badge */}
      {dogCount > 0 && (
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-white">
          {dogCount}
        </div>
      )}
      
      {/* Tooltip */}
      <div className={`absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap shadow-lg ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
        {name}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
      </div>
    </div>
  </div>
);

export default function SniffSpotsPage() {
  const [selectedSpot, setSelectedSpot] = useState<string | null>(null);

  // Dog profile data with IDs matching playdates
  const dogProfiles: { [key: string]: { id: string; name: string; breed: string; age: number; image: string; rating: number; isVetted: boolean } } = {
    'Max': { id: '1', name: 'Max', breed: 'Golden Retriever', age: 3, image: '/images/1.png', rating: 5, isVetted: true },
    'Bella': { id: '2', name: 'Bella', breed: 'French Bulldog', age: 2, image: '/images/2.png', rating: 5, isVetted: true },
    'Charlie': { id: '3', name: 'Charlie', breed: 'Border Collie', age: 4, image: '/images/3.png', rating: 4, isVetted: true },
    'Luna': { id: '4', name: 'Luna', breed: 'Husky', age: 2, image: '/images/4.png', rating: 5, isVetted: false },
    'Rocky': { id: '5', name: 'Rocky', breed: 'German Shepherd', age: 5, image: '/images/5.png', rating: 4, isVetted: false },
    'Daisy': { id: '6', name: 'Daisy', breed: 'Beagle', age: 3, image: '/images/6.png', rating: 5, isVetted: false },
    'Cooper': { id: '1', name: 'Cooper', breed: 'Labrador', age: 2, image: '/images/1.png', rating: 4, isVetted: false },
    'Milo': { id: '2', name: 'Milo', breed: 'Corgi', age: 3, image: '/images/2.png', rating: 5, isVetted: false },
    'Sophie': { id: '3', name: 'Sophie', breed: 'Poodle', age: 4, image: '/images/3.png', rating: 5, isVetted: true },
  };

  const sniffSpots = [
    { id: '1', name: 'Dublinia', top: 30, left: 40, currentDogs: ['Max', 'Bella', 'Charlie'], topDogs: ['Max (45 visits)', 'Bella (38 visits)', 'Luna (32 visits)'] },
    { id: '2', name: 'Meath Street Park', top: 60, left: 25, currentDogs: ['Rocky', 'Daisy'], topDogs: ['Rocky (52 visits)', 'Daisy (41 visits)', 'Max (35 visits)'] },
    { id: '3', name: 'City Hall Garden', top: 20, left: 70, currentDogs: ['Luna', 'Cooper', 'Milo', 'Sophie'], topDogs: ['Luna (48 visits)', 'Cooper (39 visits)', 'Milo (33 visits)'] },
  ];

  return (
    <div className="h-screen bg-white flex flex-col">
      <Header />
      
      <div className="flex-1 relative overflow-hidden">
        {/* Map image */}
        <Image
          src="/images/map.png"
          alt="Sniff Spots Map"
          fill
          className="object-cover"
          priority
        />
        
        {/* Click anywhere to deselect */}
        {selectedSpot && (
          <div 
            className="absolute inset-0 z-10" 
            onClick={() => setSelectedSpot(null)}
          />
        )}
        
        {/* Sniff spot markers */}
        {sniffSpots.map((spot) => (
          <SniffSpotMarker
            key={spot.id}
            name={spot.name}
            top={spot.top}
            left={spot.left}
            onClick={() => setSelectedSpot(selectedSpot === spot.id ? null : spot.id)}
            isSelected={selectedSpot === spot.id}
            dogCount={spot.currentDogs.length}
          />
        ))}

        {/* Selected spot info panel */}
        {selectedSpot && (
          <div className="absolute bottom-6 left-6 right-6 bg-white rounded-2xl p-6 shadow-2xl border border-gray-100 max-w-4xl mx-auto z-20 animate-scaleIn">
            {(() => {
              const spot = sniffSpots.find(s => s.id === selectedSpot);
              if (!spot) return null;
              return (
                <>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">{spot.name}</h4>
                      <p className="text-sm text-gray-500">{spot.currentDogs.length} dogs here now</p>
                    </div>
                    <button
                      onClick={() => setSelectedSpot(null)}
                      className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                      aria-label="Close"
                    >
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm font-semibold text-green-700 mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Currently Here
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {spot.currentDogs.map((dogName, i) => {
                          const dog = dogProfiles[dogName];
                          if (!dog) return null;
                          return (
                            <SmallProfileCard
                              key={i}
                              id={dog.id}
                              name={dog.name}
                              breed={dog.breed}
                              image={dog.image}
                              rating={dog.rating}
                              isVetted={dog.isVetted}
                            />
                          );
                        })}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-amber-600 mb-3 flex items-center gap-2">
                        <span className="text-amber-500">🏆</span>
                        Top Dogs
                      </p>
                      <ul className="space-y-2">
                        {spot.topDogs.map((dog, i) => (
                          <li key={i} className="text-gray-700 text-sm flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                            <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white ${i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-gray-400' : 'bg-amber-700'}`}>
                              {i + 1}
                            </span>
                            <span>{dog}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {/* Legend */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-100 z-10">
          <p className="text-xs font-semibold text-gray-500 mb-2">Map Legend</p>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <div className="w-4 h-4 bg-green-700 rounded-full border-2 border-white shadow"></div>
            <span>Sniff Spot</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <div className="w-4 h-4 bg-amber-500 rounded-full text-white text-xs flex items-center justify-center font-bold">3</div>
            <span>Dogs here</span>
          </div>
        </div>
      </div>
    </div>
  );
}
