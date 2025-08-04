export default function Loading() {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      <span className="ml-3 text-blue-500 font-medium">Loading...</span>
    </div>
  );
}
