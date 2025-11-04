'use client'

import { MapPin, ShoppingBag, MapIcon } from 'lucide-react'
import Image from 'next/image'

interface PredictionResult {
  className: string
  confidence: number
  history: string
  location: string
  buyLinks: {
    tokopedia: string
    shopee: string
  }
}

interface ResultDisplayProps {
  result: PredictionResult
  imagePreview: string
  onReset: () => void
}

export default function ResultDisplay({
  result,
  imagePreview,
  onReset,
}: ResultDisplayProps) {
  return (
    <div className="space-y-6">
      {/* Image and Confidence */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-600">Foto Anda</h3>
          <div className="relative aspect-square rounded-xl overflow-hidden border-2 border-gray-200 shadow-lg">
            <Image
              src={imagePreview}
              alt="Batik"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h2 className="text-3xl font-bold gradient-text mb-2">
              {result.className}
            </h2>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-red-600 to-orange-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${(result.confidence * 100).toFixed(1)}%`,
                  }}
                ></div>
              </div>
              <span className="font-bold text-lg text-gray-700">
                {(result.confidence * 100).toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-sm text-blue-700">
              ✓ Motif batik berhasil teridentifikasi dengan akurasi tinggi
            </p>
          </div>
        </div>
      </div>

      {/* History Section */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-orange-200 rounded-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-3">📚 Sejarah Singkat</h3>
        <p className="text-gray-700 leading-relaxed text-justify">
          {result.history}
        </p>
      </div>

      {/* Location */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
          <MapPin size={20} />
          Lokasi Produksi / Toko
        </h3>
        <p className="text-gray-700 font-semibold mb-3">{result.location}</p>
        <a
          href={`https://www.google.com/maps/search/${encodeURIComponent(
            result.location
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex items-center gap-2"
        >
          <MapIcon size={18} />
          Lihat di Google Maps
        </a>
      </div>

      {/* Shopping Links */}
      <div className="grid md:grid-cols-2 gap-4">
        <a
          href={result.buyLinks.tokopedia}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-r from-green-600 to-green-500 hover:shadow-lg text-white font-semibold py-4 px-6 rounded-xl transition-all flex items-center gap-3 justify-center"
        >
          <ShoppingBag size={20} />
          Beli di Tokopedia
        </a>
        <a
          href={result.buyLinks.shopee}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-r from-red-600 to-orange-600 hover:shadow-lg text-white font-semibold py-4 px-6 rounded-xl transition-all flex items-center gap-3 justify-center"
        >
          <ShoppingBag size={20} />
          Beli di Shopee
        </a>
      </div>

      {/* Action Buttons */}
      <button
        onClick={onReset}
        className="btn-secondary w-full"
      >
        Scan Batik Lain
      </button>
    </div>
  )
}
