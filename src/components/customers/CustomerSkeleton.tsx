export default function CustomerSkeleton() {
  return (
    <div className="space-y-8 p-10 animate-pulse">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <div className="h-6 w-48 bg-gray-300/40 rounded" />
          <div className="h-4 w-72 bg-gray-300/30 rounded" />
        </div>

        <div className="h-10 w-36 bg-gray-300/40 rounded-lg" />
      </div>

      {/* STATS */}
      <div className="grid grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-24 shimmer rounded-2xl"
          />
        ))}
      </div>

      {/* TABLE CONTROLS */}
      <div className="flex justify-between">
        <div className="h-10 w-64 shimmer rounded-lg" />
        <div className="h-10 w-40 shimmer rounded-lg" />
      </div>

      {/* TABLE */}
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-14 w-full shimmer rounded-lg"
          />
        ))}
      </div>
    </div>
  );
}