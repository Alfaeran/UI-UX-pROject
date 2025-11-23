import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ItemCardProps {
  id: string;
  title: string;
  status: 'hilang' | 'ditemukan';
  location: string;
  timeAgo: string;
  imageUrl?: string;
  onDetailClick?: (id: string) => void;
}

export function ItemCard({
  id,
  title,
  status,
  location,
  timeAgo,
  imageUrl,
  onDetailClick,
}: ItemCardProps) {
  const statusConfig = {
    hilang: {
      label: 'HILANG',
      bgColor: 'bg-red-500',
      textColor: 'text-white',
    },
    ditemukan: {
      label: 'DITEMUKAN',
      bgColor: 'bg-green-500',
      textColor: 'text-white',
    },
  };

  const config = statusConfig[status];

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Thumbnail Image */}
      <div className="relative h-48 bg-gray-200">
        {imageUrl ? (
          <ImageWithFallback
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <span>No Image</span>
          </div>
        )}
        
        {/* Status Badge */}
        <div className={`absolute top-3 right-3 ${config.bgColor} ${config.textColor} px-3 py-1 rounded-full text-sm shadow-md`}>
          {config.label}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4">
        {/* Item Title */}
        <h3 className="mb-3 line-clamp-2 min-h-[3rem]">
          {title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-2 text-gray-600 mb-2">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm line-clamp-1">{location}</span>
        </div>

        {/* Time */}
        <div className="flex items-center gap-2 text-gray-600 mb-4">
          <Clock className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm">{timeAgo}</span>
        </div>

        {/* Detail Button */}
        <button
          onClick={() => onDetailClick?.(id)}
          className="w-full py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C4A037] transition-colors"
        >
          Detail
        </button>
      </div>
    </div>
  );
}
