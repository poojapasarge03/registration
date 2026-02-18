import { AlertCircle } from 'lucide-react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="bg-red-500/20 backdrop-blur-md border border-red-500/30 rounded-xl p-6 text-center">
      <AlertCircle className="w-12 h-12 text-red-300 mx-auto mb-3" />
      <p className="text-white mb-4">{message}</p>
      <button
        onClick={onRetry}
        className="px-6 py-2 bg-white/30 backdrop-blur-md border border-white/30 rounded-lg text-white hover:bg-white/40 transition-all"
      >
        Try Again
      </button>
    </div>
  );
}
