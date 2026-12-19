import { PayerMdSpinner } from "@/components/PageLoader";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-[60vh] w-full flex items-center justify-center bg-white"
    >
      <PayerMdSpinner size={56} />
    </div>
  );
}

