
"use client";

import { useEffect, useState } from "react";
import {
  Home, Search, Heart, LogOut, MapPin,
  CalendarDays, Users, ArrowLeft, Wifi,
  Car, Coffee, Waves, CheckCircle2,
  UserPlus, LogIn
} from "lucide-react";

const hotels = [
  {
    id: 1,
    name: "โรงแรมแกรนด์ริเวอร์",
    place: "เชียงใหม่ ประเทศไทย",
    price: 1299,
    rating: 4.8,
    review: 125,
    distance: "1.5 กม. จากตัวเมือง",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
    desc: "โรงแรมบรรยากาศดี วิวสวย พร้อมสิ่งอำนวยความสะดวกครบครัน"
  },
  {
    id: 2,
    name: "โรงแรมเมลโล่บลู",
    place: "กรุงเทพมหานคร ประเทศไทย",
    price: 999,
    rating: 4.5,
    review: 86,
    distance: "2 กม. จากสถานีรถไฟฟ้า",
    img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
    desc: "ที่พักใจกลางเมือง เดินทางสะดวก ห้องพักสะอาด"
  },
  {
    id: 3,
    name: "โรงแรมซันเซ็ท",
    place: "ภูเก็ต ประเทศไทย",
    price: 1199,
    rating: 4.7,
    review: 65,
    distance: "500 ม. จากชายหาด",
    img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
    desc: "พักผ่อนท่ามกลางธรรมชาติและวิวทะเล"
  },
  {
    id: 4,
    name: "โรงแรมกรีนเนเจอร์",
    place: "เชียงราย ประเทศไทย",
    price: 899,
    rating: 4.6,
    review: 74,
    distance: "3 กม. จากใจกลางเมือง",
    img: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=900",
    desc: "โรงแรมสไตล์ธรรมชาติ เหมาะสำหรับวันพักผ่อน"
  }
];

export default function Page() {
  // ระบบสมาชิก
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);
  const [auth, setAuth] = useState("login");
  const [msg, setMsg] = useState("");

  const [rn, setRn] = useState("");
  const [re, setRe] = useState("");
  const [rp, setRp] = useState("");
  const [rc, setRc] = useState("");
  const [le, setLe] = useState("");
  const [lp, setLp] = useState("");

  // ระบบจองโรงแรม
  const [screen, S] = useState("home");
  const [hotel, H] = useState(hotels[0]);
  const [fav, F] = useState([]);
  const [dest, D] = useState("เชียงใหม่");
  const [kw, K] = useState("");
  const [ci, CI] = useState("2026-12-12");
  const [co, CO] = useState("2026-12-13");
  const [guest, G] = useState(1);
  const [sort, Sort] = useState("recommended");
  const [guestName, GN] = useState("");
  const [phone, PH] = useState("");
  const [payment, Pay] = useState("transfer");
  const [receipt, R] = useState(null);

  // โหลดข้อมูลสมาชิกจาก LocalStorage
  useEffect(() => {
    try {
      const savedUsers = JSON.parse(
        localStorage.getItem("se_users") || "[]"
      );

      const session = JSON.parse(
        localStorage.getItem("se_session") || "null"
      );

      setUsers(savedUsers);

      if (
        session &&
        savedUsers.some(x => x.email === session.email)
      ) {
        setUser(session);
      }
    } catch {
      console.log("ไม่สามารถโหลดข้อมูลสมาชิกได้");
    }
  }, []);

  const go = (page) => {
    S(page);
    window.scrollTo(0, 0);
  };

  const nights = Math.max(
    1,
    Math.ceil(
      (new Date(co) - new Date(ci)) / 86400000
    )
  );

  const total = hotel.price * nights + 200;

  const list = hotels
    .filter(h =>
      (h.name + " " + h.place)
        .toLowerCase()
        .includes(kw.toLowerCase())
    )
    .sort((a, b) =>
      sort === "price"
        ? a.price - b.price
        : sort === "rating"
        ? b.rating - a.rating
        : 0
    );

  // สมัครสมาชิก
  function register(e) {
    e.preventDefault();
    setMsg("");

    if (rp.length < 6) {
      return setMsg("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
    }

    if (rp !== rc) {
      return setMsg("รหัสผ่านยืนยันไม่ตรงกัน");
    }

    const email = re.trim().toLowerCase();

    if (users.some(x => x.email === email)) {
      return setMsg("อีเมลนี้มีบัญชีอยู่แล้ว");
    }

    const updatedUsers = [
      ...users,
      {
        name: rn.trim(),
        email,
        password: rp
      }
    ];

    setUsers(updatedUsers);

    localStorage.setItem(
      "se_users",
      JSON.stringify(updatedUsers)
    );

    setLe(email);
    setLp("");
    setAuth("login");
    setMsg("สมัครสมาชิกสำเร็จ กรุณาเข้าสู่ระบบ");
  }

  // เข้าสู่ระบบ
  function login(e) {
    e.preventDefault();

    const found = users.find(
      x =>
        x.email === le.trim().toLowerCase() &&
        x.password === lp
    );

    if (!found) {
      return setMsg("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }

    const session = {
      name: found.name,
      email: found.email
    };

    setUser(session);

    localStorage.setItem(
      "se_session",
      JSON.stringify(session)
    );

    setMsg("");
    go("home");
  }

  // ออกจากระบบ
  function logout() {
    localStorage.removeItem("se_session");

    setUser(null);
    setLp("");
    setAuth("login");
    setMsg("");

    go("home");
  }

  // เลือกโรงแรม
  function chooseHotel(h) {
    H(h);
    go("detail");
  }

  // เพิ่ม / ลบรายการโปรด
  function toggleFavorite(id) {
    F(old =>
      old.includes(id)
        ? old.filter(x => x !== id)
        : [...old, id]
    );
  }

  // ยืนยันการจอง
  function book() {
    if (!guestName.trim()) {
      return alert("กรุณากรอกชื่อผู้เข้าพัก");
    }

    if (!/^[0-9+\-\s]{9,15}$/.test(phone.trim())) {
      return alert("กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง");
    }

    R({
      id: "SE" + Date.now().toString().slice(-8),
      name: guestName,
      hotel: hotel.name,
      date: ci,
      total
    });

    go("success");
  }

  // หัวข้อหน้ารอง
  const Header = ({ title }) => (
    <header className="topbar">
      <button onClick={() => go("home")}>
        <ArrowLeft />
      </button>
      <b>{title}</b>
      <span />
    </header>
  );

  // รายการโรงแรม
  const Row = ({ h }) => (
    <article className="hotelrow">
      <img
        src={h.img}
        alt={h.name}
        onClick={() => chooseHotel(h)}
      />

      <div
        className="hotelinfo"
        onClick={() => chooseHotel(h)}
      >
        <b>{h.name}</b>
        <small>⭐ {h.rating} ({h.review} รีวิว)</small>
        <small>⌖ {h.distance}</small>
        <strong>
          ฿{h.price.toLocaleString()} / คืน
        </strong>
      </div>

      <button
        className="heart"
        onClick={() => toggleFavorite(h.id)}
      >
        <Heart
          fill={fav.includes(h.id) ? "#e45d68" : "none"}
        />
      </button>
    </article>
  );

  // หน้าเข้าสู่ระบบ / สมัครสมาชิก
  if (!user) {
    return (
      <main className="app">
        <div className="auth">

          <div className="authhero">
            <b>▰ StayEasy</b>
            <h1>
              พักสบาย
              <br />
              ทุกการเดินทาง
            </h1>
            <p>จองที่พักง่าย ๆ ในทุกการเดินทาง</p>
          </div>

          <div className="authbody">

            <div className="tabs">
              <button
                className={auth === "login" ? "on" : ""}
                onClick={() => {
                  setAuth("login");
                  setMsg("");
                }}
              >
                <LogIn /> เข้าสู่ระบบ
              </button>

              <button
                className={auth === "register" ? "on" : ""}
                onClick={() => {
                  setAuth("register");
                  setMsg("");
                }}
              >
                <UserPlus /> สมัครสมาชิก
              </button>
            </div>

            {auth === "login" ? (
              <form onSubmit={login}>
                <h2>ยินดีต้อนรับกลับ</h2>

                <label>อีเมล</label>
                <input
                  type="email"
                  required
                  value={le}
                  onChange={e => setLe(e.target.value)}
                  placeholder="example@email.com"
                />

                <label>รหัสผ่าน</label>
                <input
                  type="password"
                  required
                  value={lp}
                  onChange={e => setLp(e.target.value)}
                  placeholder="กรอกรหัสผ่าน"
                />

                <button className="primary">
                  เข้าสู่ระบบ
                </button>

                <p>
                  ยังไม่มีบัญชี?
                  <a onClick={() => {
                    setAuth("register");
                    setMsg("");
                  }}>
                    สมัครสมาชิก
                  </a>
                </p>
              </form>
            ) : (
              <form onSubmit={register}>
                <h2>สร้างบัญชีใหม่</h2>

                <label>ชื่อ - นามสกุล</label>
                <input
                  required
                  value={rn}
                  onChange={e => setRn(e.target.value)}
                  placeholder="ชื่อของคุณ"
                />

                <label>อีเมล</label>
                <input
                  type="email"
                  required
                  value={re}
                  onChange={e => setRe(e.target.value)}
                  placeholder="example@email.com"
                />

                <label>รหัสผ่าน (อย่างน้อย 6 ตัว)</label>
                <input
                  type="password"
                  required
                  value={rp}
                  onChange={e => setRp(e.target.value)}
                  placeholder="กำหนดรหัสผ่าน"
                />

                <label>ยืนยันรหัสผ่าน</label>
                <input
                  type="password"
                  required
                  value={rc}
                  onChange={e => setRc(e.target.value)}
                  placeholder="กรอกรหัสผ่านอีกครั้ง"
                />

                <button className="primary">
                  สมัครสมาชิก
                </button>

                <p>
                  มีบัญชีแล้ว?
                  <a onClick={() => {
                    setAuth("login");
                    setMsg("");
                  }}>
                    เข้าสู่ระบบ
                  </a>
                </p>
              </form>
            )}

            {msg && (
              <p className="message">{msg}</p>
            )}

            <small className="disclaimer">
              Prototype: บัญชีถูกเก็บในเบราว์เซอร์เครื่องนี้เท่านั้น
            </small>

          </div>
        </div>
      </main>
    );
  }

  // หน้าแอปหลังเข้าสู่ระบบ
  return (
    <main className="app">
      <div className="phone">

        {screen === "home" && (
          <>
            <section className="hero">

              <nav>
                <b>▰ StayEasy</b>
                <span>สวัสดี, {user.name}</span>

                <button
                  className="logout"
                  onClick={logout}
                >
                  <LogOut /> ออกจากระบบ
                </button>
              </nav>

              <div className="herotext">
                <h1>
                  พักสบาย
                  <br />
                  ทุกการเดินทาง
                </h1>
                <p>ค้นหาที่พักดี ๆ ในราคาที่ใช่สำหรับคุณ</p>
              </div>

              <div className="searchbox">

                <label>
                  <MapPin /> จุดหมายปลายทาง
                </label>

                <input
                  value={dest}
                  onChange={e => {
                    D(e.target.value);
                    K(e.target.value);
                  }}
                />

                <div className="dates">
                  <div>
                    <label><CalendarDays /> เช็กอิน</label>
                    <input
                      type="date"
                      value={ci}
                      onChange={e => CI(e.target.value)}
                    />
                  </div>

                  <div>
                    <label><CalendarDays /> เช็กเอาต์</label>
                    <input
                      type="date"
                      min={ci}
                      value={co}
                      onChange={e => CO(e.target.value)}
                    />
                  </div>
                </div>

                <label><Users /> ผู้เข้าพัก</label>

                <div className="guest">
                  <span>{guest} คน</span>
                  <button onClick={() => G(Math.max(1, guest - 1))}>−</button>
                  <button onClick={() => G(guest + 1)}>＋</button>
                </div>

                <button
                  className="primary"
                  onClick={() => go("search")}
                >
                  <Search /> ค้นหาที่พัก
                </button>

              </div>
            </section>

            <section className="section">
              <h3>
                แนะนำสำหรับคุณ
                <button onClick={() => go("search")}>
                  ดูทั้งหมด →
                </button>
              </h3>

              <div className="cards">
                {hotels.slice(0, 2).map(h => (
                  <div className="card" key={h.id}>
                    <img
                      src={h.img}
                      alt={h.name}
                      onClick={() => chooseHotel(h)}
                    />
                    <b>{h.name}</b>
                    <small>⭐ {h.rating} ({h.review} รีวิว)</small>
                    <strong>฿{h.price.toLocaleString()} / คืน</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className="section">
              <h3>ที่พักยอดนิยม</h3>
              {hotels.slice(2).map(h => (
                <Row h={h} key={h.id} />
              ))}
            </section>
          </>
        )}

        {screen === "search" && (
          <>
            <Header title="ผลการค้นหา" />

            <div className="summary">
              ⌖ {dest} · {ci} - {co} · {guest} คน
              <button onClick={() => go("home")}>แก้ไข</button>
            </div>

            <div className="filters">
              <select
                value={sort}
                onChange={e => Sort(e.target.value)}
              >
                <option value="recommended">แนะนำ</option>
                <option value="price">ราคาต่ำสุด</option>
                <option value="rating">คะแนนสูงสุด</option>
              </select>

              <button onClick={() => K("")}>ทั้งหมด</button>
              <button onClick={() => K("เชียงใหม่")}>เชียงใหม่</button>
              <button onClick={() => K("ภูเก็ต")}>ภูเก็ต</button>
            </div>

            <section className="section">
              {list.map(h => (
                <Row h={h} key={h.id} />
              ))}
            </section>
          </>
        )}

        {screen === "detail" && (
          <>
            <div
              className="detailimg"
              style={{ backgroundImage: `url(${hotel.img})` }}
            >
              <button onClick={() => go("home")}>
                <ArrowLeft />
              </button>
            </div>

            <section className="section">
              <h2>{hotel.name}</h2>
              <p>
                ⭐ {hotel.rating} ({hotel.review} รีวิว)
                · {hotel.distance}
              </p>

              <h3>สิ่งอำนวยความสะดวก</h3>

              <div className="amenities">
                <span><Wifi />Wi-Fi ฟรี</span>
                <span><Car />ที่จอดรถ</span>
                <span><Coffee />อาหารเช้า</span>
                <span><Waves />สระว่ายน้ำ</span>
              </div>

              <p>{hotel.desc}</p>

              <strong>
                ฿{hotel.price.toLocaleString()} / คืน
              </strong>

              <button
                className="primary"
                onClick={() => go("checkout")}
              >
                จองที่พัก
              </button>
            </section>
          </>
        )}

        {screen === "checkout" && (
          <>
            <Header title="ยืนยันการจอง" />

            <section className="section">
              <h3>{hotel.name}</h3>
              <p>{ci} - {co} · {nights} คืน</p>

              <div className="line">
                <span>ค่าห้องพัก</span>
                <b>฿{(hotel.price * nights).toLocaleString()}</b>
              </div>

              <div className="line">
                <span>ค่าบริการ</span>
                <b>฿200</b>
              </div>

              <div className="line total">
                <b>รวมทั้งหมด</b>
                <strong>฿{total.toLocaleString()}</strong>
              </div>

              <label>ชื่อผู้เข้าพัก</label>
              <input
                value={guestName}
                onChange={e => GN(e.target.value)}
                placeholder={user.name}
              />

              <label>เบอร์โทรศัพท์</label>
              <input
                value={phone}
                onChange={e => PH(e.target.value)}
                placeholder="08X-XXX-XXXX"
              />

              <h3>ช่องทางการชำระเงิน</h3>

              {[
                ["transfer", "โอนเงินผ่านธนาคาร"],
                ["card", "บัตรเครดิต / เดบิต"],
                ["cash", "ชำระ ณ ที่พัก"]
              ].map(([v, t]) => (
                <div
                  className="payment"
                  key={v}
                  onClick={() => Pay(v)}
                >
                  {t}
                  <input
                    type="radio"
                    checked={payment === v}
                    readOnly
                  />
                </div>
              ))}

              <button className="primary" onClick={book}>
                ยืนยันการจอง ฿{total.toLocaleString()}
              </button>
            </section>
          </>
        )}

        {screen === "success" && receipt && (
          <section className="success">
            <CheckCircle2 size={55} />
            <h2>ยืนยันการจองสำเร็จ!</h2>
            <p>หมายเลขการจอง {receipt.id}</p>
            <p>{receipt.hotel}</p>
            <p>ผู้เข้าพัก: {receipt.name}</p>
            <h2>฿{receipt.total.toLocaleString()}</h2>
            <button
              className="primary"
              onClick={() => go("home")}
            >
              กลับหน้าหลัก
            </button>
          </section>
        )}

        {screen === "favorites" && (
          <>
            <Header title="รายการโปรด" />
            <section className="section">
              {hotels
                .filter(h => fav.includes(h.id))
                .map(h => <Row h={h} key={h.id} />)}
              {fav.length === 0 && (
                <p className="empty">ยังไม่มีรายการโปรด</p>
              )}
            </section>
          </>
        )}

        {["home", "search", "favorites"].includes(screen) && (
          <footer className="bottomnav">
            <button onClick={() => go("home")}>
              <Home /><small>หน้าหลัก</small>
            </button>

            <button onClick={() => go("search")}>
              <Search /><small>ค้นหา</small>
            </button>

            <button onClick={() => go("favorites")}>
              <Heart /><small>รายการโปรด</small>
            </button>

            <button onClick={logout}>
              <LogOut /><small>ออกจากระบบ</small>
            </button>
          </footer>
        )}

      </div>
    </main>
  );
}
