import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { Input } from "../../../../components/ui/Input";
import { Button } from "../../../../components/ui/Button";
import { useNavigate } from "react-router-dom";

export function Form() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleLogin = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string } = {};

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

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    // TODO: Tích hợp logic gọi API đăng nhập ở đây
    navigate("/");
  };

  return (
    <form className="space-y-5" onSubmit={handleLogin}>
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

      <div className="flex items-center justify-between pt-1">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-500 focus:ring-blue-500" />
          <span className="text-sm text-slate-600">Ghi nhớ đăng nhập</span>
        </label>
        <a href="#" className="text-sm text-blue-500 hover:text-blue-600 font-medium">Quên mật khẩu?</a>
      </div>
      <div className="pt-2">
        <Button type="submit">Đăng nhập</Button>
      </div>
    </form>
  );
}