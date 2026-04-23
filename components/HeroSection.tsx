'use client';

import { MapPin, Star, TrendingUp } from 'lucide-react';

export default function HeroSection() {
  return (
    <header className="bg-gradient-to-br from-brand-700 via-brand-600 to-indigo-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-white/20">
          <Star className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
          <span>Beta — Free for local businesses</span>
        </div>

        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-5">
            Discover & List
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200">
              Local Businesses
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-2xl leading-relaxed">
            The simplest way for local businesses to get found online and for customers to discover
            great businesses in their community.
          </p>
        </div>

        {/* Stats row */}
        <div className="mt-10 flex flex-wrap gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center">
              <MapPin className="w-4.5 h-4.5 text-blue-200" />
            </div>
            <div>
              <p className="text-xs text-blue-200 font-medium uppercase tracking-wide">Coverage</p>
              <p className="text-sm font-semibold">All Local Areas</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-4.5 h-4.5 text-blue-200" />
            </div>
            <div>
              <p className="text-xs text-blue-200 font-medium uppercase tracking-wide">Listing</p>
              <p className="text-sm font-semibold">100% Free</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center">
              <Star className="w-4.5 h-4.5 text-blue-200" />
            </div>
            <div>
              <p className="text-xs text-blue-200 font-medium uppercase tracking-wide">Access</p>
              <p className="text-sm font-semibold">Instant Visibility</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
