'use client'

import { useState } from 'react'
import { Upload, Image as ImageIcon } from 'lucide-react'
import CameraCapture from './CameraCapture'

interface ImageUploaderProps {
  onImageSelect: (file: File, preview: string) => void
  isLoading: boolean
}

export default function ImageUploader({
  onImageSelect,
  isLoading,
}: ImageUploaderProps) {
  const [showCamera, setShowCamera] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleFileSelect = (file: File) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        onImageSelect(file, e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(e.type !== 'dragleave')
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files) {
      handleFileSelect(files[0])
    }
  }

  if (showCamera) {
    return (
      <CameraCapture
        onCapture={(file) => {
          handleFileSelect(file)
          setShowCamera(false)
        }}
        onCancel={() => setShowCamera(false)}
      />
    )
  }

  return (
    <div className="space-y-4">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
          dragActive
            ? 'border-red-500 bg-red-50'
            : 'border-gray-300 hover:border-red-400'
        }`}
      >
        <input
          type="file"
          accept="image/*"
          onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])}
          className="hidden"
          id="file-input"
          disabled={isLoading}
        />
        <label htmlFor="file-input" className="cursor-pointer">
          <ImageIcon className="w-16 h-16 mx-auto text-gray-400 mb-3" />
          <p className="text-lg font-semibold text-gray-700 mb-1">
            Drag & drop foto batik Anda di sini
          </p>
          <p className="text-gray-500 text-sm">atau klik untuk memilih file</p>
        </label>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => document.getElementById('file-input')?.click()}
          disabled={isLoading}
          className="btn-primary flex items-center gap-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Upload size={18} />
          <span>Upload Foto</span>
        </button>
        <button
          onClick={() => setShowCamera(true)}
          disabled={isLoading}
          className="btn-secondary flex items-center gap-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ImageIcon size={18} />
          <span>Ambil Foto</span>
        </button>
      </div>
    </div>
  )
}
