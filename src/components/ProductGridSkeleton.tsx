export default function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse bg-white border rounded-lg p-4 flex flex-col gap-2"
        >
          <div className="h-48 bg-gray-200 rounded-md" />
          <div className="h-6 bg-gray-200 rounded w-3/4" />
          <div className="flex justify-between items-center mt-auto">
            <div className="h-4 bg-gray-200 rounded w-1/4" />
            <div className="h-4 bg-gray-200 rounded w-1/6" />
          </div>
        </div>
      ))}
    </div>
  );
}
