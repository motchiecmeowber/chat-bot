import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ChatInput() {
  const isLoggedIn = true;

  return (
    <div className="max-w-4xl mx-auto w-full p-4">
      {isLoggedIn ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-3 relative focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
          <textarea
            rows={3}
            placeholder="Initiate a query or send a command to the AI..."
            className="w-full bg-transparent resize-none outline-none text-slate-700 placeholder:text-slate-400 p-2"
          ></textarea>

          <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
            {/* Các nút công cụ bên trái */}
            <div className="flex items-center gap-2" />

            {/* Nút Gửi bên phải */}
            <button className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-all active:scale-90 shadow-md shadow-blue-500/20">
              <ArrowUp size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white/50 backdrop-blur rounded-2xl p-6 text-center border border-slate-200 border-dashed">
          <p className="text-slate-600 mb-4">Bạn cần đăng nhập để bắt đầu trò chuyện với Yeongie.</p>
          <Link to="/login" className="inline-block bg-blue-500 text-white px-8 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20">
            Đăng nhập ngay
          </Link>
        </div>
      )}
    </div>
  )
}