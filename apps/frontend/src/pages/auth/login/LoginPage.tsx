import { Form } from "./components/Form";
import { Social } from "./components/Social";
import { Link } from "react-router-dom";

export function LoginPage() {
  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-3">Chào mừng trở lại</h2>
        <p className="text-slate-500">Vui lòng đăng nhập để tiếp tục với Yeongie</p>
      </div>

      <Form />
      <Social />
      
      <p className="text-center text-sm text-slate-600 mt-8">
        Chưa có tài khoản?{' '}
        <Link to="/register" className="text-blue-500 font-medium hover:underline transition-colors">Đăng ký ngay</Link>
      </p>
    </div>
  )
}