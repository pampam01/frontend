'use client'

import { useRef, useState } from 'react'
import { Camera, X } from 'lucide-react'

interface CameraCaptureProps {
  onCapture: (file: File) => void
  onCancel: () => void
}

export default function CameraCapture({
  onCapture,
  onCancel,
}: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isCameraActive, setIsCameraActive] = useState(false)

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsCameraActive(true)
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      alert('Tidak dapat mengakses kamera. Periksa izin akses.')
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
      tracks.forEach((track) => track.stop())
      setIsCameraActive(false)
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d')
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth
        canvasRef.current.height = videoRef.current.videoHeight
        context.drawImage(videoRef.current, 0, 0)

        canvasRef.current.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'batik-photo.jpg', {
              type: 'image/jpeg',
            })
            onCapture(file)
            stopCamera()
          }
        }, 'image/jpeg')
      }
    }
  }

  if (!isCameraActive) {
    return (
      <button
        onClick={startCamera}
        className="btn-primary flex items-center gap-2 w-full justify-center"
      >
        <Camera size={20} />
        Ambil Foto Langsung
      </button>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl overflow-hidden max-w-md w-full">
        <div className="relative">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full aspect-video bg-black"
          />
          <button
            onClick={() => {
              stopCamera()
              onCancel()
            }}
            className="absolute top-4 right-4 bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-4 space-y-3">
          <button
            onClick={capturePhoto}
            className="btn-primary w-full"
          >
            <Camera size={20} className="mx-auto" />
            Ambil Foto
          </button>
          <button
            onClick={() => {
              stopCamera()
              onCancel()
            }}
            className="btn-secondary w-full"
          >
            Batal
          </button>
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
