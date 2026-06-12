import { Form } from "./components/Form";
import { Social } from "./components/Social";
import { Link } from "react-router-dom";

export function RegisterPage() {
  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-3">Tạo tài khoản mới</h2>
        <p className="text-slate-500">Điền thông tin của bạn để tham gia cùng Yeongie</p>
      </div>

      <Form />
      <Social />
      
      <p className="text-center text-sm text-slate-600 mt-8">
        Đã có tài khoản?{' '}
        <Link to="/login" className="text-blue-500 font-medium hover:underline transition-colors">Đăng nhập ngay</Link>
      </p>
    </div>
  )
}