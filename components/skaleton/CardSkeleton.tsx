const SkeletonCardLoader = () => {
  return (
    <div className="bg-white/5 rounded-[2rem] border border-white/5 p-6 animate-pulse">
      <div className="flex justify-between items-start mb-4">
        {/* Icon Square */}
        <div className="p-3 bg-white/10 rounded-2xl w-12 h-12"></div>
        {/* Action Buttons */}
        <div className="flex gap-2">
          <div className="w-8 h-8 bg-white/10 rounded-lg"></div>
          <div className="w-8 h-8 bg-white/10 rounded-lg"></div>
        </div>
      </div>

      {/* Title Line */}
      <div className="h-6 bg-white/10 rounded-md w-3/4 mb-2"></div>
      {/* Address Line */}
      <div className="h-3 bg-white/5 rounded-md w-1/2 mb-6"></div>

      {/* Action Button */}
      <div className="w-full h-12 bg-white/10 rounded-xl border border-white/5"></div>
    </div>
  );
};

export default SkeletonCardLoader;