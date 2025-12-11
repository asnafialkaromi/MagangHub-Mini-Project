export default function ProductListSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse bg-white border rounded-lg p-4 flex gap-4"
        >
          <div className="w-32 h-32 bg-gray-200 rounded-md" />
          <div className="flex-1 flex flex-col justify-between gap-2">
            <div className="h-6 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="flex justify-between mt-auto">
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="h-4 bg-gray-200 rounded w-1/6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
