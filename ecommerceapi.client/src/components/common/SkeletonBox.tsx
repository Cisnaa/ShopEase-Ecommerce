function SkeletonBox({ className }: { className: string }) {
  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded-3xl ${className}`}
    />
  );
}

export default SkeletonBox;