import { useEffect } from 'react';

interface Props {
  message: string;
  onDone: () => void;
}

export function Toast({ message, onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      className="toast fixed bottom-6 right-6 z-[200] px-5 py-3 rounded-xl font-semibold
                 text-sm shadow-2xl text-gray-900"
      style={{ background: 'var(--accent)' }}
    >
      {message}
    </div>
  );
}
