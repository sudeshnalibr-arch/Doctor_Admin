import SkeletonCardLoader from "./CardSkeleton";

const SkeletonListLoader = ({ count = 6 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCardLoader key={index} />
      ))}
    </div>
  );
};

export default SkeletonListLoader;