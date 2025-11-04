export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
        <div
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-red-600 border-r-orange-500 animate-spin"
          style={{ animationDuration: '1.5s' }}
        ></div>
      </div>
      <p className="mt-4 text-gray-600 font-semibold">Menganalisis motif batik...</p>
    </div>
  )
}
