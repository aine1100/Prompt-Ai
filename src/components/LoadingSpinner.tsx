interface LoadingSpinnerProps {
  className?: string;
}

export default function LoadingSpinner({ className = "w-5 h-5" }: LoadingSpinnerProps) {
  return (
    <div className="flex items-center justify-center">
      <div className={`animate-spin rounded-full border-b-2 border-white ${className}`}></div>
    </div>
  );
}