import React, { useState } from 'react';
import { FileText, Laptop, PawPrint, MapPin, Calendar, Upload, CheckCircle } from 'lucide-react';

type Category = 'electronics' | 'documents' | 'animals' | null;

interface FormData {
  category: Category;
  title: string;
  description: string;
  location: string;
  date: string;
  // Electronics fields
  brand?: string;
  serialNumber?: string;
  color?: string;
  // Documents fields
  issuingAgency?: string;
  cardholderName?: string;
}

function PenemuanForm() {
  const [formData, setFormData] = useState<FormData>({
    category: null,
    title: '',
    description: '',
    location: '',
    date: '',
    brand: '',
    serialNumber: '',
    color: '#000000',
    issuingAgency: '',
    cardholderName: '',
  });

  const categories = [
    { id: 'electronics', label: 'Elektronik', icon: Laptop },
    { id: 'documents', label: 'Dokumen', icon: FileText },
    { id: 'animals', label: 'Hewan', icon: PawPrint },
  ];

  const handleCategoryChange = (categoryId: Category) => {
    setFormData({ ...formData, category: categoryId });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Penemuan submitted:', formData);
    alert('Laporan penemuan berhasil dikirim!');
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8 border-t-4 border-green-500">
      {/* Form Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h2 className="text-green-600">
            Laporan Barang Ditemukan
          </h2>
          <p className="text-sm text-gray-600">
            Laporkan barang yang Anda temukan
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Category Selection */}
        <div>
          <label className="block mb-3 text-gray-700">
            Pilih Kategori <span className="text-green-600">*</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              const isSelected = formData.category === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryChange(category.id as Category)}
                  className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-green-500 bg-green-50 shadow-md'
                      : 'border-[#E5E7EB] hover:border-green-300'
                  }`}
                >
                  <Icon className={`w-8 h-8 mb-2 ${isSelected ? 'text-green-600' : 'text-gray-600'}`} />
                  <span className={`text-sm ${isSelected ? 'text-green-600' : 'text-gray-700'}`}>
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Common Fields */}
        <div className="space-y-4">
          <div>
            <label htmlFor="title" className="block mb-2 text-gray-700">
              Judul <span className="text-green-600">*</span>
            </label>
            <input
              id="title"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Contoh: Dompet Kulit Coklat"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block mb-2 text-gray-700">
              Deskripsi <span className="text-green-600">*</span>
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              placeholder="Jelaskan detail barang yang ditemukan (ciri khas, kondisi, dll)"
              required
            />
          </div>

          <div>
            <label htmlFor="location" className="block mb-2 text-gray-700">
              Lokasi Penemuan <span className="text-green-600">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="location"
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full pl-11 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Contoh: Gedung Teknik Informatika Lt. 3"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="date" className="block mb-2 text-gray-700">
              Tanggal Penemuan <span className="text-green-600">*</span>
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full pl-11 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>
          </div>
        </div>

        {/* Dynamic Form Container */}
        {formData.category && (
          <div className="border-t-2 border-dashed border-[#E5E7EB] pt-6">
            <p className="text-sm text-gray-600 mb-4">Informasi Spesifik Kategori</p>

            {/* Electronics Fields */}
            {formData.category === 'electronics' && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="brand" className="block mb-2 text-gray-700">
                    Merk/Brand
                  </label>
                  <input
                    id="brand"
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Contoh: Samsung, Apple, Sony"
                  />
                </div>

                <div>
                  <label htmlFor="serial" className="block mb-2 text-gray-700">
                    Nomor Seri
                  </label>
                  <input
                    id="serial"
                    type="text"
                    value={formData.serialNumber}
                    onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Masukkan nomor seri jika ada"
                  />
                </div>

                <div>
                  <label htmlFor="color" className="block mb-2 text-gray-700">
                    Warna Perangkat
                  </label>
                  <div className="flex gap-3">
                    <input
                      id="color"
                      type="color"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      className="h-11 w-20 border border-[#E5E7EB] rounded-lg cursor-pointer"
                    />
                    <input
                      type="text"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      className="flex-1 px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Atau ketik nama/kode warna"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Documents Fields */}
            {formData.category === 'documents' && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="agency" className="block mb-2 text-gray-700">
                    Instansi Penerbit (misal: KTP/SIM)
                  </label>
                  <input
                    id="agency"
                    type="text"
                    value={formData.issuingAgency}
                    onChange={(e) => setFormData({ ...formData, issuingAgency: e.target.value })}
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Contoh: Kepolisian Surabaya, Bank BCA"
                  />
                </div>

                <div>
                  <label htmlFor="cardholder" className="block mb-2 text-gray-700">
                    Nama Tertera di Kartu
                  </label>
                  <input
                    id="cardholder"
                    type="text"
                    value={formData.cardholderName}
                    onChange={(e) => setFormData({ ...formData, cardholderName: e.target.value })}
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Nama pemilik dokumen"
                  />
                </div>
              </div>
            )}

            {/* Animals category */}
            {formData.category === 'animals' && (
              <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
                <PawPrint className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>Form untuk kategori Hewan akan muncul di sini</p>
                <p className="text-sm mt-1">(Contoh: Jenis hewan, Warna bulu, Ciri khusus)</p>
              </div>
            )}
          </div>
        )}

        {/* Image Upload Section */}
        <div>
          <label className="block mb-2 text-gray-700">
            Upload Foto (Opsional)
          </label>
          <div className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-8 text-center hover:border-green-300 transition-colors cursor-pointer">
            <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p className="text-gray-600 mb-1">Klik untuk upload atau drag & drop</p>
            <p className="text-sm text-gray-500">PNG, JPG hingga 5MB</p>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 px-6 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-md"
        >
          Kirim Laporan Penemuan
        </button>
      </form>
    </div>
  );
}

export function PenemuanPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="mb-3 text-green-600">
            Lapor Barang Ditemukan
          </h1>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Laporkan barang yang Anda temukan untuk membantu pemiliknya menemukan kembali barang mereka
          </p>
        </div>

        {/* Form */}
        <PenemuanForm />
      </div>
    </div>
  );
}
