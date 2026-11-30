
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Hotel, Search, MapPin, Star, Heart, User, CalendarDays,
  Users, BedDouble, ArrowLeft, ArrowRight, LogIn, UserPlus,
  LogOut, Menu, X, CheckCircle2, Clock, ShieldCheck,
  Wifi, Coffee, Car, Waves, SlidersHorizontal, ClipboardList,
  Home, Eye, EyeOff, ChevronRight
} from "lucide-react";
import { createClient } from "../lib/supabase/client";

const hotels = [
  {
    id: "h1", name: "โรงแรมแกรนด์ริเวอร์", location: "เชียงใหม่",
    price: 1299, rating: 4.8, reviews: 328, type: "โรงแรม",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000",
    description: "ที่พักบรรยากาศดีริมแม่น้ำ เหมาะสำหรับการพักผ่อน พร้อมสิ่งอำนวยความสะดวกครบครัน",
    amenities: ["Wi-Fi ฟรี", "อาหารเช้า", "ที่จอดรถ", "สระว่ายน้ำ"]
  },
  {
    id: "h2", name: "โรงแรมเมลโล่บลู", location: "กรุงเทพมหานคร",
    price: 999, rating: 4.5, reviews: 215, type: "โรงแรม",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1000",
    description: "โรงแรมสไตล์โมเดิร์น เดินทางสะดวก ใกล้แหล่งช้อปปิ้งและร้านอาหาร",
    amenities: ["Wi-Fi ฟรี", "อาหารเช้า", "ฟิตเนส", "ที่จอดรถ"]
  },
  {
    id: "h3", name: "โรงแรมซันเซ็ท", location: "ภูเก็ต",
    price: 1199, rating: 4.7, reviews: 194, type: "รีสอร์ต",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000",
    description: "รีสอร์ตบรรยากาศทะเล วิวสวย เหมาะสำหรับวันหยุดและการพักผ่อน",
    amenities: ["Wi-Fi ฟรี", "สระว่ายน้ำ", "อาหารเช้า", "วิวทะเล"]
  },
  {
    id: "h4", name: "โรงแรมกรีนเนเจอร์", location: "เชียงราย",
    price: 899, rating: 4.6, reviews: 156, type: "รีสอร์ต",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1000",
    description: "ที่พักใกล้ชิดธรรมชาติ เงียบสงบ รายล้อมด้วยต้นไม้และภูเขา",
    amenities: ["Wi-Fi ฟรี", "อาหารเช้า", "ที่จอดรถ", "สวน"]
  },
  {
    id: "h5", name: "เดอะเมาน์เทนวิว", location: "แม่ฮ่องสอน",
    price: 1590, rating: 4.9, reviews: 102, type: "รีสอร์ต",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1000",
    description: "บ้านพักวิวภูเขาและหมอกยามเช้า บรรยากาศเป็นส่วนตัว",
    amenities: ["Wi-Fi ฟรี", "อาหารเช้า", "วิวภูเขา", "ที่จอดรถ"]
  },
  {
    id: "h6", name: "ซีบรีซ รีสอร์ต", location: "กระบี่",
    price: 1890, rating: 4.8, reviews: 241, type: "รีสอร์ต",
    image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=1000",
    description: "รีสอร์ตใกล้ชายหาด พร้อมสระว่ายน้ำและพื้นที่พักผ่อน",
    amenities: ["Wi-Fi ฟรี", "สระว่ายน้ำ", "วิวทะเล", "อาหารเช้า"]
  }
];

const money = (n) => Number(n || 0).toLocaleString("th-TH");
const today = new Date().toISOString().slice(0, 10);
const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

export default function Page() {
  const supabase = useMemo(() => createClient(), []);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState("login");
  const [authOpen, setAuthOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [page, setPage] = useState("home");
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [destination, setDestination] = useState("ทั้งหมด");
  const [sort, setSort] = useState("recommended");
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [notice, setNotice] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      setUser(data.user || null);
      setLoading(false);
      if (data.user) loadProfile(data.user.id);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;
        const currentUser = session?.user || null;
        setUser(currentUser);
        if (currentUser) {
          loadProfile(currentUser.id);
          loadBookings(currentUser.id);
        } else {
          setProfile(null);
          setBookings([]);
        }
      }
    );

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [supabase]);

  async function loadProfile(id) {
    const { data } = await supabase
      .from("tbluser").select("*").eq("user_id", id).maybeSingle();
    setProfile(data || null);
  }

  async function loadBookings(id) {
    const { data, error } = await supabase
      .from("bookings").select("*").eq("user_id", id)
      .order("created_at", { ascending: false });
    if (!error) setBookings(data || []);
  }

  async function handleAuth(e) {
    e.preventDefault();
    setMessage("");
    if (password.length < 6) {
      setMessage("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
      return;
    }
    if (mode === "register" && !fullname.trim()) {
      setMessage("กรุณากรอกชื่อ-นามสกุล");
      return;
    }

    setBusy(true);
    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: fullname.trim() } }
        });
        if (error) throw error;
        if (data.session) {
          setMessage("สมัครสมาชิกสำเร็จ");
          setAuthOpen(false);
        } else {
          setMessage("สมัครสมาชิกสำเร็จ กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(), password
        });
        if (error) throw error;
        setAuthOpen(false);
        setMessage("");
      }
    } catch (err) {
      setMessage(err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    setPage("home");
    setNotice("ออกจากระบบแล้ว");
  }

  function go(target) {
    setPage(target);
    setSelected(null);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleFavorite(id) {
    setFavorites((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id]
    );
  }

  const filteredHotels = useMemo(() => {
    let result = hotels.filter((h) => {
      const matchText = `${h.name} ${h.location}`.toLowerCase()
        .includes(search.toLowerCase());
      const matchPlace = destination === "ทั้งหมด" || h.location === destination;
      return matchText && matchPlace;
    });
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [search, destination, sort]);

  function openHotel(hotel) {
    setSelected(hotel);
    setPage("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startBooking(hotel) {
    if (!user) {
      setSelected(hotel);
      setAuthOpen(true);
      setMode("login");
      setMessage("กรุณาเข้าสู่ระบบก่อนทำการจอง");
      return;
    }
    setSelected(hotel);
    setPage("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const nights = Math.max(
    1,
    Math.ceil((new Date(checkOut) - new Date(checkIn)) / 86400000)
  );
  const totalPrice = selected ? selected.price * nights * rooms : 0;

  async function confirmBooking() {
    if (!user) {
      setAuthOpen(true);
      return;
    }
    if (checkOut <= checkIn) {
      setNotice("วันเช็กเอาต์ต้องอยู่หลังวันเช็กอิน");
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("bookings").insert({
      user_id: user.id,
      hotel_id: selected.id,
      hotel_name: selected.name,
      hotel_location: selected.location,
      check_in: checkIn,
      check_out: checkOut,
      guests: Number(guests),
      rooms: Number(rooms),
      total_price: totalPrice,
      status: "รอยืนยัน"
    });
    setBusy(false);
    if (error) {
      setNotice("บันทึกการจองไม่สำเร็จ: " + error.message);
      return;
    }
    await loadBookings(user.id);
    setPage("success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function cancelBooking(id) {
    const { error } = await supabase.from("bookings")
      .update({ status: "ยกเลิก" }).eq("id", id).eq("user_id", user.id);
    if (error) setNotice("ยกเลิกไม่สำเร็จ: " + error.message);
    else {
      await loadBookings(user.id);
      setNotice("ยกเลิกการจองแล้ว");
    }
  }

  const destinations = ["ทั้งหมด", ...new Set(hotels.map((h) => h.location))];

  function HotelCard({ hotel }) {
    return (
      <article className="hotel-card">
        <div className="hotel-image-wrap" onClick={() => openHotel(hotel)}>
          <img src={hotel.image} alt={hotel.name} className="hotel-image" />
          <span className="image-tag">{hotel.type}</span>
          <button className={`favorite-btn ${favorites.includes(hotel.id) ? "active" : ""}`}
            onClick={(e) => { e.stopPropagation(); toggleFavorite(hotel.id); }}
            aria-label="เพิ่มรายการโปรด">
            <Heart size={19} fill={favorites.includes(hotel.id) ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="hotel-info">
          <div className="hotel-title-row">
            <h3>{hotel.name}</h3>
            <span className="rating"><Star size={14} fill="currentColor" /> {hotel.rating}</span>
          </div>
          <p className="muted"><MapPin size={14} /> {hotel.location}</p>
          <div className="hotel-bottom">
            <div><strong className="price">฿{money(hotel.price)}</strong><span className="muted"> / คืน</span></div>
            <button className="small-primary" onClick={() => openHotel(hotel)}>ดูรายละเอียด</button>
          </div>
        </div>
      </article>
    );
  }

  if (loading) {
    return <div className="loading-screen"><div className="loader" /><p>กำลังโหลด StayEasy...</p></div>;
  }

  return (
    <main className="app">
      <header className="topbar">
        <button className="brand" onClick={() => go("home")}>
          <span className="brand-icon"><Hotel size={23} /></span>
          <span>Stay<span>Easy</span><small>FIND YOUR HAPPY PLACE</small></span>
        </button>

        <nav className={`main-nav ${mobileMenu ? "show" : ""}`}>
          <button className={page === "home" || page === "results" ? "nav-active" : ""}
            onClick={() => go("home")}>หน้าแรก</button>
          <button className={page === "favorites" ? "nav-active" : ""}
            onClick={() => go("favorites")}>รายการโปรด</button>
          <button className={page === "mybookings" ? "nav-active" : ""}
            onClick={() => user ? go("mybookings") : setAuthOpen(true)}>การจองของฉัน</button>
        </nav>

        <div className="top-actions">
          {user ? (
            <>
              <button className="user-chip" onClick={() => go("profile")}>
                <span className="user-avatar"><User size={16} /></span>
                <span>{profile?.fullname || user.user_metadata?.full_name || user.email?.split("@")[0]}</span>
              </button>
              <button className="icon-button" onClick={logout} title="ออกจากระบบ"><LogOut size={18} /></button>
            </>
          ) : (
            <>
              <button className="login-link" onClick={() => { setMode("login"); setAuthOpen(true); }}>เข้าสู่ระบบ</button>
              <button className="primary-button top-register" onClick={() => { setMode("register"); setAuthOpen(true); }}>สมัครสมาชิก</button>
            </>
          )}
          <button className="mobile-menu" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {page === "home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <span className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT JOURNEY STARTS HERE</span>
              <h1>ค้นหาที่พักที่ใช่<br /><em>ในวันพักผ่อนของคุณ</em></h1>
              <p>ค้นพบโรงแรมและที่พักสวย ๆ ในประเทศไทย จองง่าย สะดวก และสบายใจ</p>
              <button className="hero-button" onClick={() => document.getElementById("hotel-search")?.scrollIntoView({ behavior: "smooth" })}>
                ค้นหาที่พัก <ArrowRight size={18} />
              </button>
            </div>
            <div className="hero-image">
              <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200" alt="รีสอร์ตริมสระว่ายน้ำ" />
              <div className="hero-floating"><Star size={16} fill="currentColor" /> ที่พักแนะนำ <strong>4.9/5</strong></div>
            </div>
            <div className="hero-shape" />
          </section>

          <section className="search-panel container" id="hotel-search">
            <div className="search-heading"><div><span className="eyebrow">PLAN YOUR STAY</span><h2>คุณอยากไปพักที่ไหน?</h2></div><span className="search-icon"><Search /></span></div>
            <div className="search-fields">
              <label className="field"><span><MapPin size={16} /> จุดหมายปลายทาง</span>
                <select value={destination} onChange={(e) => setDestination(e.target.value)}>
                  {destinations.map((d) => <option key={d}>{d}</option>)}
                </select>
              </label>
              <label className="field"><span><CalendarDays size={16} /> เช็กอิน</span>
                <input type="date" min={today} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
              </label>
              <label className="field"><span><CalendarDays size={16} /> เช็กเอาต์</span>
                <input type="date" min={checkIn} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
              </label>
              <label className="field"><span><Users size={16} /> ผู้เข้าพัก</span>
                <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                  {[1,2,3,4,5,6,7,8].map((n) => <option key={n} value={n}>{n} คน</option>)}
                </select>
              </label>
              <button className="search-submit" onClick={() => go("results")}><Search size={18} /> ค้นหาที่พัก</button>
            </div>
          </section>

          <section className="container section">
            <div className="section-heading"><div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>ที่พักแนะนำ</h2><p>คัดสรรที่พักยอดนิยมสำหรับการเดินทางครั้งต่อไป</p></div><button className="text-button" onClick={() => go("results")}>ดูทั้งหมด <ArrowRight size={16} /></button></div>
            <div className="hotel-grid">{hotels.slice(0, 3).map((h) => <HotelCard key={h.id} hotel={h} />)}</div>
          </section>

          <section className="destination-section">
            <div className="container"><div className="section-heading"><div><span className="eyebrow">EXPLORE THAILAND</span><h2>เลือกจุดหมายปลายทาง</h2><p>ออกไปค้นพบสถานที่ใหม่ ๆ ที่คุณจะหลงรัก</p></div></div>
              <div className="destination-grid">
                {[
                  ["เชียงใหม่","https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600"],
                  ["กรุงเทพมหานคร","https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600"],
                  ["ภูเก็ต","https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600"],
                  ["กระบี่","https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=600"]
                ].map(([name,img]) => <button className="destination-card" key={name} onClick={() => { setDestination(name); go("results"); }}>
                  <img src={img} alt={name} /><span>{name}<small>ค้นหาที่พัก <ArrowRight size={13} /></small></span>
                </button>)}
              </div>
            </div>
          </section>
        </>
      )}

      {page === "results" && (
        <section className="container page-section">
          <button className="back-link" onClick={() => go("home")}><ArrowLeft size={17} /> กลับหน้าแรก</button>
          <div className="section-heading"><div><span className="eyebrow">FIND YOUR STAY</span><h2>ค้นหาที่พัก</h2><p>พบที่พัก {filteredHotels.length} แห่ง</p></div></div>
          <div className="filter-bar">
            <div className="search-input"><Search size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="ค้นหาชื่อโรงแรมหรือจังหวัด..." /></div>
            <select value={destination} onChange={(e) => setDestination(e.target.value)}>{destinations.map((d) => <option key={d}>{d}</option>)}</select>
            <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="recommended">แนะนำ</option><option value="price-low">ราคาต่ำไปสูง</option><option value="price-high">ราคาสูงไปต่ำ</option><option value="rating">คะแนนสูงสุด</option></select>
          </div>
          {filteredHotels.length ? <div className="hotel-grid">{filteredHotels.map((h) => <HotelCard key={h.id} hotel={h} />)}</div> : <div className="empty-state"><Search size={34} /><h3>ไม่พบที่พักที่ค้นหา</h3><p>ลองเปลี่ยนคำค้นหาหรือเลือกจังหวัดอื่น</p></div>}
        </section>
      )}

      {page === "detail" && selected && (
        <section className="container page-section">
          <button className="back-link" onClick={() => go("results")}><ArrowLeft size={17} /> กลับไปยังรายการที่พัก</button>
          <div className="detail-layout">
            <div className="detail-main">
              <img className="detail-image" src={selected.image} alt={selected.name} />
              <div className="detail-title"><div><span className="eyebrow">{selected.type}</span><h1>{selected.name}</h1><p className="muted"><MapPin size={16} /> {selected.location}</p></div><span className="rating big"><Star size={17} fill="currentColor" /> {selected.rating} <small>({selected.reviews} รีวิว)</small></span></div>
              <div className="detail-block"><h3>เกี่ยวกับที่พัก</h3><p>{selected.description}</p></div>
              <div className="detail-block"><h3>สิ่งอำนวยความสะดวก</h3><div className="amenity-grid">{selected.amenities.map((a) => <span key={a}><CheckCircle2 size={17} /> {a}</span>)}</div></div>
            </div>
            <aside className="booking-aside"><span className="eyebrow">BEST PRICE GUARANTEE</span><div className="aside-price">฿{money(selected.price)} <small>/ คืน</small></div><p className="muted">ราคาต่อห้องต่อคืน</p><div className="aside-divider" /><div className="aside-row"><CalendarDays size={17} /> เลือกวันเข้าพักในขั้นตอนถัดไป</div><div className="aside-row"><ShieldCheck size={17} /> จองได้อย่างมั่นใจ</div><button className="primary-button full-button" onClick={() => startBooking(selected)}>จองที่พักนี้ <ArrowRight size={17} /></button><button className="outline-button full-button" onClick={() => toggleFavorite(selected.id)}><Heart size={17} /> {favorites.includes(selected.id) ? "บันทึกรายการโปรดแล้ว" : "เพิ่มในรายการโปรด"}</button></aside>
          </div>
        </section>
      )}

      {page === "booking" && selected && (
        <section className="container page-section narrow">
          <button className="back-link" onClick={() => setPage("detail")}><ArrowLeft size={17} /> กลับรายละเอียดที่พัก</button>
          <span className="eyebrow">COMPLETE YOUR BOOKING</span><h1 className="page-title">ยืนยันการจอง</h1>
          <div className="booking-layout">
            <div className="booking-form-card">
              <h3>ข้อมูลการเข้าพัก</h3>
              <div className="form-grid">
                <label className="field"><span>วันเช็กอิน</span><input type="date" min={today} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} /></label>
                <label className="field"><span>วันเช็กเอาต์</span><input type="date" min={checkIn} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} /></label>
                <label className="field"><span>จำนวนผู้เข้าพัก</span><select value={guests} onChange={(e) => setGuests(e.target.value)}>{[1,2,3,4,5,6,7,8].map((n) => <option key={n} value={n}>{n} คน</option>)}</select></label>
                <label className="field"><span>จำนวนห้อง</span><select value={rooms} onChange={(e) => setRooms(e.target.value)}>{[1,2,3,4,5].map((n) => <option key={n} value={n}>{n} ห้อง</option>)}</select></label>
              </div>
              <div className="guest-note"><ShieldCheck size={18} /> บัญชีผู้จอง: {user?.email}</div>
              <button className="primary-button full-button confirm-booking" disabled={busy} onClick={confirmBooking}>{busy ? "กำลังบันทึก..." : "ยืนยันการจอง"} <ArrowRight size={18} /></button>
            </div>
            <aside className="booking-summary">
              <img src={selected.image} alt={selected.name} />
              <h3>{selected.name}</h3><p className="muted"><MapPin size={14} /> {selected.location}</p>
              <div className="aside-divider" />
              <div className="bill-row"><span>ราคาต่อคืน</span><strong>฿{money(selected.price)}</strong></div>
              <div className="bill-row"><span>จำนวนคืน</span><strong>{nights} คืน</strong></div>
              <div className="bill-row"><span>จำนวนห้อง</span><strong>{rooms} ห้อง</strong></div>
              <div className="aside-divider" />
              <div className="bill-total"><span>ยอดรวมทั้งหมด</span><strong>฿{money(totalPrice)}</strong></div>
              <small className="muted">ชำระเงินกับที่พักตามเงื่อนไขที่พัก</small>
            </aside>
          </div>
        </section>
      )}

      {page === "success" && (
        <section className="container success-wrap">
          <div className="success-card"><div className="success-icon"><CheckCircle2 size={42} /></div><span className="eyebrow">BOOKING RECEIVED</span><h1>ส่งคำขอจองสำเร็จ!</h1><p>ระบบบันทึกข้อมูลการจองของคุณแล้ว สามารถตรวจสอบสถานะได้ที่เมนูการจองของฉัน</p><button className="primary-button" onClick={() => go("mybookings")}>ดูการจองของฉัน <ArrowRight size={17} /></button><button className="text-button" onClick={() => go("home")}>กลับหน้าแรก</button></div>
        </section>
      )}

      {page === "favorites" && (
        <section className="container page-section"><span className="eyebrow">YOUR COLLECTION</span><h1 className="page-title">รายการโปรด</h1><p className="muted section-subtitle">ที่พักที่คุณบันทึกไว้</p>
          {hotels.filter((h) => favorites.includes(h.id)).length ? <div className="hotel-grid">{hotels.filter((h) => favorites.includes(h.id)).map((h) => <HotelCard key={h.id} hotel={h} />)}</div> : <div className="empty-state"><Heart size={36} /><h3>ยังไม่มีรายการโปรด</h3><p>กดรูปหัวใจบนที่พักเพื่อบันทึกไว้ได้เลย</p><button className="primary-button" onClick={() => go("results")}>ค้นหาที่พัก</button></div>}
        </section>
      )}

      {page === "mybookings" && (
        <section className="container page-section"><span className="eyebrow">YOUR TRIPS</span><h1 className="page-title">การจองของฉัน</h1><p className="muted section-subtitle">รายการจองที่พักทั้งหมดของคุณ</p>
          {!user ? <div className="empty-state"><User size={36} /><h3>กรุณาเข้าสู่ระบบ</h3><button className="primary-button" onClick={() => setAuthOpen(true)}>เข้าสู่ระบบ</button></div> :
          bookings.length ? <div className="booking-list">{bookings.map((b) => <article className="booking-item" key={b.id}><div className="booking-item-icon"><Hotel /></div><div className="booking-item-info"><h3>{b.hotel_name}</h3><p><MapPin size={14} /> {b.hotel_location}</p><p><CalendarDays size={14} /> {b.check_in} ถึง {b.check_out}</p><p><Users size={14} /> {b.guests} คน · {b.rooms} ห้อง</p></div><div className="booking-item-end"><strong>฿{money(b.total_price)}</strong><span className={`status ${b.status === "ยกเลิก" ? "cancelled" : ""}`}>{b.status}</span>{b.status !== "ยกเลิก" && <button className="cancel-button" onClick={() => cancelBooking(b.id)}>ยกเลิกการจอง</button>}</div></article>)}</div> :
          <div className="empty-state"><ClipboardList size={36} /><h3>ยังไม่มีรายการจอง</h3><p>เริ่มต้นค้นหาที่พักสำหรับทริปถัดไปของคุณ</p><button className="primary-button" onClick={() => go("results")}>ค้นหาที่พัก</button></div>}
        </section>
      )}

      {page === "profile" && (
        <section className="container page-section narrow"><span className="eyebrow">YOUR ACCOUNT</span><h1 className="page-title">บัญชีของฉัน</h1>
          <div className="profile-card"><div className="profile-avatar"><User size={34} /></div><h2>{profile?.fullname || user?.user_metadata?.full_name || "สมาชิก StayEasy"}</h2><p className="muted">{user?.email}</p><div className="profile-detail"><span>อีเมล</span><strong>{user?.email}</strong></div><div className="profile-detail"><span>สมัครสมาชิกเมื่อ</span><strong>{user?.created_at ? new Date(user.created_at).toLocaleDateString("th-TH") : "-"}</strong></div><button className="outline-button full-button" onClick={() => go("mybookings")}>ดูประวัติการจอง</button><button className="danger-button full-button" onClick={logout}><LogOut size={17} /> ออกจากระบบ</button></div>
        </section>
      )}

      <footer className="footer"><div className="container footer-inner"><button className="brand footer-brand" onClick={() => go("home")}><span className="brand-icon"><Hotel size={21} /></span><span>Stay<span>Easy</span><small>FIND YOUR HAPPY PLACE</small></span></button><p>© 2026 StayEasy. ค้นหาที่พักที่ใช่ แล้วออกเดินทางไปด้วยกัน</p></div></footer>

      {authOpen && (
        <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setAuthOpen(false); }}>
          <div className="auth-modal">
            <button className="modal-close" onClick={() => setAuthOpen(false)}><X size={20} /></button>
            <div className="auth-logo"><span className="brand-icon"><Hotel size={24} /></span></div>
            <span className="eyebrow">WELCOME TO STAYEASY</span>
            <h2>{mode === "login" ? "ยินดีต้อนรับกลับมา" : "สร้างบัญชี StayEasy"}</h2>
            <p className="muted">{mode === "login" ? "เข้าสู่ระบบเพื่อจองที่พักและจัดการการเดินทาง" : "สมัครสมาชิกเพื่อเริ่มต้นการเดินทางของคุณ"}</p>
            <div className="auth-tabs"><button className={mode === "login" ? "selected" : ""} onClick={() => { setMode("login"); setMessage(""); }}>เข้าสู่ระบบ</button><button className={mode === "register" ? "selected" : ""} onClick={() => { setMode("register"); setMessage(""); }}>สมัครสมาชิก</button></div>
            <form onSubmit={handleAuth}>
              {mode === "register" && <label className="auth-field">ชื่อ-นามสกุล<input value={fullname} onChange={(e) => setFullname(e.target.value)} placeholder="กรอกชื่อ-นามสกุล" required /></label>}
              <label className="auth-field">อีเมล<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" required /></label>
              <label className="auth-field">รหัสผ่าน<div className="password-wrap"><input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="อย่างน้อย 6 ตัวอักษร" required minLength={6} /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>
              {message && <div className="auth-message">{message}</div>}
              <button className="primary-button full-button auth-submit" disabled={busy}>{busy ? "กำลังดำเนินการ..." : mode === "login" ? <><LogIn size={18} /> เข้าสู่ระบบ</> : <><UserPlus size={18} /> สมัครสมาชิก</>}</button>
            </form>
            <p className="auth-foot">การใช้งานแสดงว่าคุณยอมรับเงื่อนไขการให้บริการของ StayEasy</p>
          </div>
        </div>
      )}

      {notice && <div className="toast"><span>{notice}</span><button onClick={() => setNotice("")}><X size={16} /></button></div>}
    </main>
  );
}
