// src/components/ui/Spinner.jsx
export default function Spinner() {
  return (
    <div className="flex justify-center py-12">
      <div className="w-10 h-10 border-4 border-cyan-400/80 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
