'use client';

import { Phone, Mail, Globe, Building2, Calendar } from 'lucide-react';
import { Listing } from '@/types';

interface BusinessCardProps {
  listing: Listing;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

const AVATAR_COLORS = [
  'from-blue-400 to-blue-600',
  'from-purple-400 to-purple-600',
  'from-emerald-400 to-emerald-600',
  'from-rose-400 to-rose-600',
  'from-amber-400 to-amber-600',
  'from-teal-400 to-teal-600',
  'from-indigo-400 to-indigo-600',
  'from-pink-400 to-pink-600',
];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export default function BusinessCard({ listing }: BusinessCardProps) {
  const initials = getInitials(listing.business_name);
  const avatarColor = getAvatarColor(listing.business_name);

  return (
    <div className="card p-6 group hover:-translate-y-1 transition-all duration-300">
      {/* Header */}
      <div className="flex items-start gap-4 mb-5">
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${avatarColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-sm`}
        >
          {initials || <Building2 className="w-5 h-5" />}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 text-lg leading-tight truncate group-hover:text-brand-700 transition-colors">
            {listing.business_name}
          </h3>
          <div className="flex items-center gap-1.5 mt-1">
            <Calendar className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-xs text-gray-400">Listed {formatDate(listing.created_at)}</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-50 mb-5" />

      {/* Contact details */}
      <div className="space-y-3">
        <a
          href={`tel:${listing.phone}`}
          className="flex items-center gap-3 text-sm text-gray-600 hover:text-brand-600 transition-colors group/item"
        >
          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover/item:bg-blue-100 transition-colors">
            <Phone className="w-3.5 h-3.5 text-blue-500" />
          </div>
          <span className="truncate font-medium">{listing.phone}</span>
        </a>

        <a
          href={`mailto:${listing.email}`}
          className="flex items-center gap-3 text-sm text-gray-600 hover:text-brand-600 transition-colors group/item"
        >
          <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover/item:bg-purple-100 transition-colors">
            <Mail className="w-3.5 h-3.5 text-purple-500" />
          </div>
          <span className="truncate font-medium">{listing.email}</span>
        </a>

        {listing.website && (
          <a
            href={
              listing.website.startsWith('http')
                ? listing.website
                : `https://${listing.website}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm text-gray-600 hover:text-brand-600 transition-colors group/item"
          >
            <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover/item:bg-emerald-100 transition-colors">
              <Globe className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <span className="truncate font-medium">
              {listing.website.replace(/^https?:\/\//, '')}
            </span>
          </a>
        )}
      </div>
    </div>
  );
}
