
"use client";

import { useEffect, useState } from "react";
import { createClient } from "../lib/supabase/client";
import {
  LogIn,
  UserPlus,
  LogOut,
  Hotel
} from "lucide-react";

export default function Page() {
  const supabase = createClient();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [mode, setMode] = useState("login");

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  // ตรวจสอบ Session เมื่อเปิดเว็บไซต์
  useEffect(() => {
    let mounted = true;

    async function checkUser() {
      const {
        data: { user }
      } = await supabase.auth.getUser();

      if (mounted) {
        setUser(user);
        setLoading(false);
      }
    }

    checkUser();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  // สมัครสมาชิก
  async function register(e) {
    e.preventDefault();
    setMessage("");

    if (password.length < 6) {
      setMessage("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("รหัสผ่านยืนยันไม่ตรงกัน");
      return;
    }

    setBusy(true);

    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password: password,
      options: {
        data: {
          full_name: fullname.trim()
        }
      }
    });

    setBusy(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    if (data.session) {
      setMessage("สมัครสมาชิกสำเร็จ!");
    } else {
      setMessage(
        "สมัครสมาชิกสำเร็จ กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี"
      );
    }

    setPassword("");
    setConfirmPassword("");
  }

  // เข้าสู่ระบบ
  async function login(e) {
    e.preventDefault();
    setMessage("");
    setBusy(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password: password
    });

    setBusy(false);

    if (error) {
      setMessage("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
      return;
    }

    setMessage("เข้าสู่ระบบสำเร็จ");
  }

  // ออกจากระบบ
  async function logout() {
    setBusy(true);

    const { error } = await supabase.auth.signOut();

    setBusy(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("ออกจากระบบเรียบร้อย");
    setPassword("");
  }

  if (loading) {
    return (
      <main className="auth">
        <p>กำลังตรวจสอบบัญชี...</p>
      </main>
    );
  }

  // หน้าเมื่อเข้าสู่ระบบแล้ว
  if (user) {
    return (
      <main className="auth">
        <div className="authhero">
          <Hotel size={45} />
          <h1>StayEasy</h1>
          <p>ยินดีต้อนรับเข้าสู่ระบบ</p>
        </div>

        <div className="authbody">
          <h2>บัญชีของฉัน</h2>

          <p>
            ชื่อ: {user.user_metadata?.full_name || "-"}
          </p>

          <p>
            อีเมล: {user.email}
          </p>

          <p>
            สถานะ: เข้าสู่ระบบแล้ว
          </p>

          <button
            className="primary"
            onClick={logout}
            disabled={busy}
          >
            <LogOut size={18} />
            {busy ? "กำลังออกจากระบบ..." : "ออกจากระบบ"}
          </button>

          {message && (
            <p className="message">{message}</p>
          )}
        </div>
      </main>
    );
  }

  // หน้า Login และ Register
  return (
    <main className="auth">

      <div className="authhero">
        <Hotel size={45} />
        <h1>StayEasy</h1>
        <p>พักสบาย ทุกการเดินทาง</p>
      </div>

      <div className="authbody">

        <div className="tabs">

          <button
            className={mode === "login" ? "on" : ""}
            onClick={() => {
              setMode("login");
              setMessage("");
            }}
          >
            <LogIn size={16} />
            เข้าสู่ระบบ
          </button>

          <button
            className={mode === "register" ? "on" : ""}
            onClick={() => {
              setMode("register");
              setMessage("");
            }}
          >
            <UserPlus size={16} />
            สมัครสมาชิก
          </button>

        </div>

        {mode === "register" ? (

          <form onSubmit={register}>
            <h2>สมัครสมาชิก</h2>

            <label>ชื่อ - นามสกุล</label>

            <input
              required
              value={fullname}
              onChange={e => setFullname(e.target.value)}
              placeholder="กรอกชื่อของคุณ"
            />

            <label>อีเมล</label>

            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="example@email.com"
            />

            <label>รหัสผ่าน</label>

            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="อย่างน้อย 6 ตัวอักษร"
            />

            <label>ยืนยันรหัสผ่าน</label>

            <input
              type="password"
              required
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="กรอกรหัสผ่านอีกครั้ง"
            />

            <button className="primary" disabled={busy}>
              <UserPlus size={18} />
              {busy ? "กำลังสมัคร..." : "สมัครสมาชิก"}
            </button>
          </form>

        ) : (

          <form onSubmit={login}>
            <h2>เข้าสู่ระบบ</h2>

            <label>อีเมล</label>

            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="example@email.com"
            />

            <label>รหัสผ่าน</label>

            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="กรอกรหัสผ่าน"
            />

            <button className="primary" disabled={busy}>
              <LogIn size={18} />
              {busy ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
            </button>
          </form>

        )}

        {message && (
          <p className="message">{message}</p>
        )}

      </div>
    </main>
  );
}
