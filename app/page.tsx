'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, Plus, Building2, RefreshCw } from 'lucide-react';
import { createSupabaseClient } from '@/lib/supabase';
import BusinessCard from '@/components/BusinessCard';
import SubmitModal from '@/components/SubmitModal';
import HeroSection from '@/components/HeroSection';
import { Listing } from '@/types';

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [filteredListings, setFilteredListings] = useState<Listing[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [noSupabase, setNoSupabase] = useState(false);

  const fetchListings = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const supabase = createSupabaseClient();
    if (!supabase) {
      setNoSupabase(true);
      setIsLoading(false);
      return;
    }

    try {
      let query = supabase
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false });

      if (searchQuery.trim()) {
        query = query.or(
          `business_name.ilike.%${searchQuery.trim()}%,email.ilike.%${searchQuery.trim()}%,phone.ilike.%${searchQuery.trim()}%`
        );
      }

      const { data, error: fetchError } = await query;

      if (fetchError) {
        setError('Failed to load listings. Please try again.');
        return;
      }

      setListings(data as Listing[]);
      setFilteredListings(data as Listing[]);
    } catch {
      setError('An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSubmitSuccess = () => {
    setIsModalOpen(false);
    fetchListings();
  };

  if (noSupabase) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-50 to-blue-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-lg p-10 max-w-lg w-full text-center">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-8 h-8 text-amber-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Database Not Connected</h2>
          <p className="text-gray-500 mb-6 leading-relaxed">
            Supabase environment variables are not configured. Please set{' '}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-mono text-brand-700">NEXT_PUBLIC_SUPABASE_URL</code>{' '}
            and{' '}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-mono text-brand-700">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{' '}
            to connect the directory to a live database.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 text-left text-sm text-gray-600">
            <p className="font-semibold mb-2 text-gray-800">Setup steps:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Create a Supabase project</li>
              <li>Run the SQL migration below</li>
              <li>Add your environment variables</li>
              <li>Redeploy the application</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <HeroSection />

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Search + CTA bar */}
        <div className="-mt-8 mb-10 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1 max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search businesses by name, email, or phone..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-gray-900 placeholder-gray-400 text-sm sm:text-base transition-all duration-200"
            />
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-primary flex items-center justify-center gap-2 py-4 px-6 rounded-2xl shadow-md whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            List Your Business
          </button>
        </div>

        {/* Results count */}
        {!isLoading && !error && (
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-500 text-sm">
              {searchQuery
                ? `Found ${filteredListings.length} result${filteredListings.length !== 1 ? 's' : ''} for "${searchQuery}"`
                : `${listings.length} business${listings.length !== 1 ? 'es' : ''} listed`}
            </p>
            <button
              onClick={fetchListings}
              className="flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card p-6 animate-pulse">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-xl flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-3 bg-gray-100 rounded" />
                  <div className="h-3 bg-gray-100 rounded w-4/5" />
                  <div className="h-3 bg-gray-100 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-red-500 text-2xl">!</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Something went wrong</h3>
            <p className="text-gray-500 mb-4">{error}</p>
            <button onClick={fetchListings} className="btn-primary">
              Try Again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !error && filteredListings.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Building2 className="w-10 h-10 text-brand-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {searchQuery ? 'No businesses found' : 'Be the first to list!'}
            </h3>
            <p className="text-gray-500 max-w-sm mx-auto mb-8">
              {searchQuery
                ? `No businesses match "${searchQuery}". Try a different search term.`
                : 'There are no business listings yet. Add yours and get discovered by local customers!'}
            </p>
            {!searchQuery && (
              <button onClick={() => setIsModalOpen(true)} className="btn-primary">
                Add Your Business
              </button>
            )}
          </div>
        )}

        {/* Listings grid */}
        {!isLoading && !error && filteredListings.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => (
              <BusinessCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </main>

      {/* Submit Modal */}
      <SubmitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleSubmitSuccess}
      />
    </div>
  );
}
