import React, { useState } from 'react';
import { FileText, Laptop, PawPrint, MapPin, Calendar, Upload } from 'lucide-react';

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

function DynamicForm() {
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
    console.log('Form submitted:', formData);
    alert('Laporan berhasil dikirim!');
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Category Selection */}
        <div>
          <label className="block mb-3 text-gray-700">
            Pilih Kategori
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
                      ? 'border-[#0080C8] bg-[#0080C8]/5 shadow-md'
                      : 'border-[#E5E7EB] hover:border-[#0080C8]/50'
                  }`}
                >
                  <Icon className={`w-8 h-8 mb-2 ${isSelected ? 'text-[#0080C8]' : 'text-gray-600'}`} />
                  <span className={`text-sm ${isSelected ? 'text-[#0080C8]' : 'text-gray-700'}`}>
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
              Judul <span className="text-red-500">*</span>
            </label>
            <input
              id="title"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent"
              placeholder="Contoh: Dompet Kulit Coklat"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block mb-2 text-gray-700">
              Deskripsi <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent resize-none"
              placeholder="Jelaskan detail barang yang hilang atau ditemukan"
              required
            />
          </div>

          <div>
            <label htmlFor="location" className="block mb-2 text-gray-700">
              Lokasi <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="location"
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full pl-11 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent"
                placeholder="Contoh: Gedung Teknik Informatika Lt. 3"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="date" className="block mb-2 text-gray-700">
              Tanggal Kejadian <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full pl-11 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent"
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
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent"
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
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent"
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
                      className="flex-1 px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent"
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
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent"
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
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent"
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
          <div className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-8 text-center hover:border-[#0080C8] transition-colors cursor-pointer">
            <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p className="text-gray-600 mb-1">Klik untuk upload atau drag & drop</p>
            <p className="text-sm text-gray-500">PNG, JPG hingga 5MB</p>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 px-6 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C4A037] transition-colors shadow-md"
        >
          Kirim Laporan
        </button>
      </form>
    </div>
  );
}

export function PasangIklanPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="mb-3">
            Pasang Iklan
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Laporkan barang hilang atau ditemukan untuk membantu civitas akademika ITS
          </p>
        </div>

        {/* Single Form */}
        <DynamicForm />
      </div>
    </div>
  );
}