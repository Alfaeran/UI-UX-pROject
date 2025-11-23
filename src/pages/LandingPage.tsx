import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, AlertCircle, CheckCircle } from 'lucide-react';
import { ItemCard } from '../components/ItemCard';

type FilterTab = 'semua' | 'hilang' | 'ditemukan';

// Mock data for demonstration
const mockItems = [
  {
    id: '1',
    title: 'Dompet Kulit Coklat',
    status: 'hilang' as const,
    location: 'Gedung Departemen Teknik Informatika',
    timeAgo: '2 jam lalu',
    imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400',
  },
  {
    id: '2',
    title: 'KTP atas nama Ahmad Hidayat',
    status: 'ditemukan' as const,
    location: 'Perpustakaan ITS Lt. 2',
    timeAgo: '5 jam lalu',
    imageUrl: 'https://images.unsplash.com/photo-1589613187478-f72b98496aed?w=400',
  },
  {
    id: '3',
    title: 'Laptop ASUS VivoBook',
    status: 'hilang' as const,
    location: 'Ruang Kelas C301',
    timeAgo: '1 hari lalu',
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
  },
  {
    id: '4',
    title: 'Kunci Motor Honda Beat',
    status: 'ditemukan' as const,
    location: 'Parkiran Gedung Rektorat',
    timeAgo: '3 jam lalu',
    imageUrl: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400',
  },
  {
    id: '5',
    title: 'Jaket Hitam Eiger',
    status: 'hilang' as const,
    location: 'Kantin Bawah',
    timeAgo: '6 jam lalu',
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
  },
  {
    id: '6',
    title: 'Kartu Mahasiswa ITS',
    status: 'ditemukan' as const,
    location: 'Gedung Kuliah Umum',
    timeAgo: '4 jam lalu',
    imageUrl: 'https://images.unsplash.com/photo-1553835973-dec43bfddbeb?w=400',
  },
];

export function LandingPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = mockItems.filter((item) => {
    const matchesFilter =
      activeFilter === 'semua' ||
      (activeFilter === 'hilang' && item.status === 'hilang') ||
      (activeFilter === 'ditemukan' && item.status === 'ditemukan');

    const matchesSearch =
      searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0080C8] to-[#0060A0] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="mb-4">
              Selamat Datang di BarangTemu
            </h1>
            <p className="text-xl opacity-90 mb-8">
              Platform Lost & Found Institut Teknologi Sepuluh Nopember
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate('/pasang-iklan')}
              className="px-8 py-3 bg-white text-[#0080C8] rounded-lg hover:bg-gray-100 transition-colors shadow-lg flex items-center gap-2 min-w-[240px] justify-center"
            >
              <AlertCircle className="w-5 h-5" />
              Lapor Kehilangan
            </button>
            <button
              onClick={() => navigate('/pasang-iklan')}
              className="px-8 py-3 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C4A037] transition-colors shadow-lg flex items-center gap-2 min-w-[240px] justify-center"
            >
              <CheckCircle className="w-5 h-5" />
              Lapor Penemuan
            </button>
          </div>
        </div>
      </section>

      {/* Main Feed Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        {/* Section Title */}
        <h2 className="mb-6">
          Aktivitas Terkini di Kampus
        </h2>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari barang hilang atau ditemukan..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => setActiveFilter('semua')}
            className={`px-6 py-2 rounded-full transition-all ${
              activeFilter === 'semua'
                ? 'bg-[#D4AF37] text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-[#D4AF37]'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setActiveFilter('hilang')}
            className={`px-6 py-2 rounded-full transition-all ${
              activeFilter === 'hilang'
                ? 'bg-[#D4AF37] text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-[#D4AF37]'
            }`}
          >
            Barang Hilang Terbaru
          </button>
          <button
            onClick={() => setActiveFilter('ditemukan')}
            className={`px-6 py-2 rounded-full transition-all ${
              activeFilter === 'ditemukan'
                ? 'bg-[#D4AF37] text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-[#D4AF37]'
            }`}
          >
            Barang Ditemukan Terbaru
          </button>
        </div>

        {/* Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                {...item}
                onDetailClick={(id) => alert(`Detail untuk item ${id} (Demo)`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-gray-600 mb-2">
              Tidak ada barang ditemukan
            </h3>
            <p className="text-gray-500">
              Coba ubah filter atau kata kunci pencarian
            </p>
          </div>
        )}
      </section>

      {/* Call to Action Section */}
      <section className="bg-white py-16 mt-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-4">
            Bantu Sesama Mahasiswa ITS
          </h2>
          <p className="text-gray-600 mb-8">
            Jika Anda kehilangan atau menemukan barang di area kampus, segera laporkan untuk memudahkan proses pengembalian.
          </p>
          <button
            onClick={() => navigate('/pasang-iklan')}
            className="px-8 py-3 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C4A037] transition-colors shadow-lg"
          >
            Pasang Laporan Sekarang
          </button>
        </div>
      </section>
    </div>
  );
}
