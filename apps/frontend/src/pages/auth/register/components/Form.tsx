import { useState } from "react";
import { Mail, Lock, User } from "lucide-react";
import { Input } from "../../../../components/ui/Input";
import { Button } from "../../../../components/ui/Button";
import { useNavigate } from "react-router-dom";

export function Form() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; confirmPassword?: string }>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleRegister = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; email?: string; password?: string; confirmPassword?: string } = {};

    if (!name.trim()) {
      newErrors.name = "Vui lòng nhập họ và tên";
    }

    if (!email.trim()) {
      newErrors.email = "Vui lòng nhập Email";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        newErrors.email = "Email không hợp lệ";
      }
    }

    if (!password.trim()) {
      newErrors.password = "Vui lòng nhập Mật khẩu";
    } else if (password.length < 8) {
      newErrors.password = "Mật khẩu phải có ít nhất 8 ký tự";
    }

    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = "Vui lòng xác nhận Mật khẩu";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu xác nhận không khớp";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    // TODO: Tích hợp logic gọi API đăng ký ở đây
    setShowSuccess(true);
  };

  return (
    <>
    <form className="space-y-5" onSubmit={handleRegister}>
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">Họ và tên</label>
        <Input type="text" placeholder="Tên của bạn" icon={<User size={18} />} value={name} onChange={(e) => { setName(e.target.value); setErrors(prev => ({ ...prev, name: undefined })); }} />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">Email</label>
        <Input type="email" placeholder="example@gmail.com" icon={<Mail size={18} />} value={email} onChange={(e) => { setEmail(e.target.value); setErrors(prev => ({ ...prev, email: undefined })); }} />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">Mật khẩu</label>
        <Input type="password" placeholder="••••••••" icon={<Lock size={18} />} value={password} onChange={(e) => { setPassword(e.target.value); setErrors(prev => ({ ...prev, password: undefined })); }} />
        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">Xác nhận mật khẩu</label>
        <Input type="password" placeholder="••••••••" icon={<Lock size={18} />} value={confirmPassword} onChange={(e) => { setConfirmPassword(e.target.value); setErrors(prev => ({ ...prev, confirmPassword: undefined })); }} />
        {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
      </div>

      <div className="pt-2">
        <Button type="submit">Đăng ký</Button>
      </div>
    </form>

    {showSuccess && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm px-4">
        <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center">
          <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Thành công!</h3>
          <p className="text-slate-500 mb-6">Tài khoản của bạn đã được tạo. Vui lòng đăng nhập để tiếp tục.</p>
          <Button onClick={() => navigate("/login")} className="w-full">
            Đến trang Đăng nhập
          </Button>
        </div>
      </div>
    )}
    </>
  );
}