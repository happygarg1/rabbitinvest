export default function Toast({ toasts, onClose }){
  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {toasts.map(t => (
        <div key={t.id} className={`min-w-[240px] max-w-sm px-4 py-3 rounded shadow border text-sm bg-white dark:bg-gray-800 dark:border-gray-700 ${
          t.type==='success' ? 'border-green-300' : t.type==='error' ? 'border-red-300' : 'border-gray-200'
        }`}>
          <div className="flex items-start gap-3">
            <div className={`mt-1 h-2 w-2 rounded-full ${t.type==='success'?'bg-green-500':t.type==='error'?'bg-red-500':'bg-indigo-500'}`}></div>
            <div className="flex-1 text-gray-800 dark:text-gray-100">{t.message}</div>
            <button className="text-gray-500 hover:text-gray-700 dark:text-gray-300" onClick={() => onClose(t.id)}>×</button>
          </div>
        </div>
      ))}
    </div>
  );
}
