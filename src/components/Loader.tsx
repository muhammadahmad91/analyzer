export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      
      {/* animated pulse ring */}
      <div className="relative flex items-center justify-center">
        
        <div className="w-14 h-14 rounded-full border-4 border-blue-500 animate-ping opacity-60"></div>
        
        <div className="absolute w-10 h-10 rounded-full bg-blue-600"></div>

      </div>

      {/* loading text */}
      <p className="mt-4 text-gray-400 animate-pulse tracking-wide">
        🤖 AI is analyzing data...
      </p>

    </div>
  );
}