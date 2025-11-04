'use client'

import { useState } from 'react'
import ImageUploader from '@/components/ImageUploader'
import ResultDisplay from '@/components/ResultDisplay'
import LoadingSpinner from '@/components/LoadingSpinner'
import axios from 'axios'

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

// Database batik info untuk 10 kelas
const batikDatabase: Record<string, Omit<PredictionResult, 'className' | 'confidence'>> = {
  'Batik Cap Asem Arang': {
    history:
      'Motif ini berasal dari Semarang, mengacu pada filosofi pohon asam yang jarang (asem arang). Motif ini melambangkan kebaikan, manfaat yang mengalir kepada pemakainya, dan merupakan salah satu motif khas yang berkembang di Kampung Batik Semarang. Desain yang sederhana namun penuh makna membuat motif ini populer di kalangan penggemar batik tradisional.',
    location: 'Laksmi Art Batik, Kampung Batik Semarang No.44 RT04 RW02, Semarang',
    buyLinks: {
      tokopedia: 'https://www.tokopedia.com/find/kain-batik-motif-semarangan',
      shopee: 'https://shopee.co.id/Batik-Cap-Semarang-Warak-Asem-i.103655283.29538862544',
    },
  },
  'Batik Cap Asem Sinom': {
    history:
      'Motif ini berangkat dari simbolisasi daun dan buah asam, sering digunakan sebagai motif pelengkap dalam batik pesisir khas Semarang. Memiliki makna kesuburan dan keberkahan bagi pemakai. Kombinasi unsur botani ini mencerminkan kearifan lokal dalam memilih inspirasi dari alam sekitar. Batik dengan motif ini banyak dipakai dalam acara-acara formal dan keagamaan.',
    location: 'Kampung Batik Semarang, Semarang Tengah',
    buyLinks: {
      tokopedia: 'https://www.tokopedia.com/find/kain-batik-motif-semarangan',
      shopee: 'https://shopee.co.id/list/Batik/Semarang',
    },
  },
  'Batik Cap Asem Warak': {
    history:
      'Motif ini adalah gabungan unsur pohon asam dan warak (hewan mitologi khas Semarang). Melambangkan akulturasi budaya dan keberanian dalam menghadapi tantangan hidup. Warak adalah simbol toleransi etnik di Kota Semarang yang mencerminkan keberagaman budaya. Motif ini sering digunakan dalam perayaan festival dan acara budaya penting.',
    location: 'Zie Batik, Kampung Malon, Gunungpati, Semarang',
    buyLinks: {
      tokopedia: 'https://www.tokopedia.com/find/kain-batik-motif-semarangan',
      shopee: 'https://shopee.co.id/Batik-Cap-Semarang-Warak-Asem-i.103655283.29538862544',
    },
  },
  'Batik Cap Blekok': {
    history:
      'Motif ini terinspirasi burung blekok yang banyak ditemukan di sawah-sawah Semarang. Melambangkan ketekunan dan kedamaian dalam bekerja, serta bagian dari fauna ikonik motif Semarang. Blekok merupakan burung yang penuh manfaat bagi ekosistem pertanian lokal. Kehadiran motif ini menunjukkan penghormatan terhadap kearifan ekologi leluhur.',
    location: 'Kampung Batik Semarang, Semarang Tengah',
    buyLinks: {
      tokopedia: 'https://www.tokopedia.com/find/kain-batik-motif-semarangan',
      shopee: 'https://shopee.co.id/list/Batik/Semarang',
    },
  },
  'Batik Cap Blekok Warak': {
    history:
      'Kombinasi dua fauna lokal dan mitologi Semarang—blekok dan warak—adalah simbol harmoni, keanekaragaman budaya, serta kekuatan komunitas pesisir. Motif ini menggabungkan elemen nyata (blekok) dan mitologi (warak) dalam satu desain yang kohesif. Hal ini mencerminkan filosofi Semarang yang menganggap keduanya penting dalam identitas budaya.',
    location: 'Zie Batik, Gunungpati, Semarang',
    buyLinks: {
      tokopedia: 'https://www.tokopedia.com/find/kain-batik-motif-semarangan',
      shopee: 'https://shopee.co.id/Batik-Cap-Semarang-Warak-Asem-i.103655283.29538862544',
    },
  },
  'Batik Cap Gambang Semarangan': {
    history:
      'Motif ini terinspirasi alat musik tradisional gambang dan motif flora fauna Semarang, mewakili semangat seni dan kreativitas warga Semarang. Gambang adalah instrumen yang kaya dengan sejarah dan makna budaya di Jawa. Desain motif ini sering menampilkan pola geometris yang harmonis, mencerminkan ritme dan irama musik.',
    location: 'Kampung Batik Semarang, Semarang Tengah',
    buyLinks: {
      tokopedia: 'https://www.tokopedia.com/find/kain-batik-motif-semarangan',
      shopee: 'https://shopee.co.id/list/Batik/Semarang',
    },
  },
  'Batik Cap Kembang Sepatu': {
    history:
      'Motif bunga kembang sepatu (hibiscus) mengekspresikan keindahan, keanggunan, dan semangat positif. Populer sebagai inspirasi baru dalam dunia batik modern dan pelestarian flora lokal Indonesia. Bunga ini adalah lambang keindahan yang tahan lama dan selalu bermekaran sepanjang tahun. Motif ini sering dipilih oleh generasi muda yang ingin tampil modern namun tetap menjaga tradisi.',
    location: 'Kampung Batik Semarang, Semarang Tengah',
    buyLinks: {
      tokopedia: 'https://www.tokopedia.com/find/kain-batik-motif-semarangan',
      shopee: 'https://shopee.co.id/list/Batik/Semarang',
    },
  },
  'Batik Cap Semarangan': {
    history:
      'Motif ini merangkum kekhasan, identitas, serta keindahan kota Semarang dalam satu kain. Motif-motif biasanya mengangkat flora, fauna, dan ikon-ikon kota seperti Lawang Sewu dan Tugu Muda. Sebagai batik semarangan yang paling ikonik, desain ini menjadi simbol cinta akan budaya lokal Semarang. Batik ini sering digunakan dalam berbagai kesempatan mulai dari santai hingga formal.',
    location: 'Benang Raja Batik, Jl. DI Panjaitan 34, Semarang',
    buyLinks: {
      tokopedia: 'https://www.tokopedia.com/find/kain-batik-motif-semarangan',
      shopee: 'https://shopee.co.id/Batik-Semarang-Terlengkap-Harga-Terbaru',
    },
  },
  'Batik Cap Tugu Muda': {
    history:
      'Motif Tugu Muda diambil dari monumen bersejarah yang menjadi simbol perlawanan di Semarang. Motif ini melambangkan semangat perjuangan, patriotisme, dan sejarah pertempuran lima hari Semarang. Tugu Muda adalah bukti nyata dedikasi rakyat Semarang dalam memperjuangkan kemerdekaan. Pemakaian motif ini sering dipilih oleh mereka yang ingin menunjukkan kebanggaan akan sejarah lokal.',
    location: 'Laksmi Art Batik, Kampung Batik Semarang 44 RT04 RW02, Semarang',
    buyLinks: {
      tokopedia: 'https://www.tokopedia.com/find/kain-batik-motif-semarangan',
      shopee: 'https://shopee.co.id/Batik-cap-Semarang-Tugumuda-Asem-i.103655283.42158218747',
    },
  },
  'Batik Cap Warak Beras Utah': {
    history:
      'Motif Warak adalah simbol akulturasi budaya Jawa, Tionghoa, dan Arab di Semarang. Warak Beras Utah menambah elemen kreativitas seni batik pesisir dengan sentuhan modern. Nama unik ini menggabungkan tradisi lokal (warak) dengan inovasi baru (beras utah). Batik dengan motif ini menjadi pilihan favorit bagi mereka yang menghargai kolaborasi budaya dan kreativitas tanpa batas.',
    location: 'Zie Batik, Gunungpati, Semarang',
    buyLinks: {
      tokopedia: 'https://www.tokopedia.com/find/kain-batik-motif-semarangan',
      shopee: 'https://shopee.co.id/list/Batik/Semarang',
    },
  },
}

export default function Home() {
  const [currentImage, setCurrentImage] = useState<string>('')
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleImageSelect = async (file: File, preview: string) => {
    setCurrentImage(preview)
    setIsLoading(true)

    try {
      // Ganti dengan URL backend Anda
      const formData = new FormData()
      formData.append('image', file)

      const response = await axios.post(
        'http://127.0.0.1:5000/api/predict', // Sesuaikan dengan backend URL
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )

      const { class: className, confidence } = response.data

      // Ambil data dari database
      const dbData = batikDatabase[className]

      if (dbData) {
        setResult({
          className,
          confidence,
          ...dbData,
        })
      } else {
        alert('Motif batik tidak teridentifikasi. Coba lagi dengan foto lain.')
      }
    } catch (error) {
      console.error('Prediction error:', error)
      alert('Terjadi kesalahan dalam memprediksi. Silakan coba lagi.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setCurrentImage('')
    setResult(null)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 text-white py-6 shadow-lg">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-2">
            🎨 BatikScan
          </h1>
          <p className="text-center text-red-50 text-lg">
            Deteksi Motif Batik dengan AI, Sejarah & Link Pembelian
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 md:py-12">
        {!result ? (
          <div className="space-y-6">
            <div className="bg-white rounded-xl card-shadow p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Mulai Scan Batik
              </h2>
              <p className="text-gray-600 mb-6">
                Upload atau ambil foto batik Anda, dan AI kami akan mengidentifikasi motifnya beserta sejarah dan link pembelian.
              </p>
              <ImageUploader
                onImageSelect={handleImageSelect}
                isLoading={isLoading}
              />
            </div>

            {isLoading && (
              <div className="bg-white rounded-xl card-shadow p-8">
                <LoadingSpinner />
              </div>
            )}

            {/* Info Box */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
                <h3 className="font-bold text-blue-900 mb-2">🎯 Akurat</h3>
                <p className="text-sm text-blue-700">
                  AI terlatih mengenali 10+ motif batik khas Semarang
                </p>
              </div>
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg">
                <h3 className="font-bold text-green-900 mb-2">📚 Edukatif</h3>
                <p className="text-sm text-green-700">
                  Pelajari sejarah dan makna setiap motif batik
                </p>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-lg">
                <h3 className="font-bold text-purple-900 mb-2">🛒 Belanja</h3>
                <p className="text-sm text-purple-700">
                  Link langsung ke Tokopedia dan Shopee
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl card-shadow p-8">
            <ResultDisplay
              result={result}
              imagePreview={currentImage}
              onReset={handleReset}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6 mt-12">
        <p className="text-gray-400">
          © 2025 BatikScan. Lestarikan Batik Indonesia dengan AI.
        </p>
      </footer>
    </div>
  )
}
