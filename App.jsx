import { useState } from "react";
import {
  Search, ShoppingCart, Star, MessageCircle, Store, Settings, Plus, Minus,
  Trash2, X, ChevronLeft, Check, Package, Truck, Wallet, Pencil, ImagePlus,
  Tag, ChevronRight
} from "lucide-react";

const CATS = [
  { id: "fashion-pria", label: "Fashion Pria", emoji: "👔" },
  { id: "fashion-wanita", label: "Fashion Wanita", emoji: "👗" },
  { id: "elektronik", label: "Elektronik", emoji: "🔌" },
  { id: "rumah-tangga", label: "Rumah Tangga", emoji: "🧺" },
  { id: "kecantikan", label: "Kecantikan", emoji: "💄" },
  { id: "makanan", label: "Makanan", emoji: "🍱" },
];

const SWATCHES = ["#EE4D2D", "#D6336C", "#1D4ED8", "#0F766E", "#B45309", "#7C3AED"];

const seed = (accent) => ([
  { id: 1, name: "Kaos Polos Cotton Combed 30s", cat: "fashion-pria", price: 45000, sold: 1240, stock: 89, rating: 4.8,
    desc: "Bahan cotton combed 30s, adem dan tidak mudah melar. Tersedia banyak warna.",
    reviews: [{ user: "Budi_S", stars: 5, text: "Bahannya enak, jahitan rapi." }, { user: "Rina88", stars: 4, text: "Sesuai gambar, pengiriman cepat." }] },
  { id: 2, name: "Dress Rajut Turtleneck", cat: "fashion-wanita", price: 129000, sold: 856, stock: 42, rating: 4.7,
    desc: "Rajut tebal, cocok untuk cuaca dingin atau AC kantor. Fit to L.",
    reviews: [{ user: "Maya_K", stars: 5, text: "Cantik banget, warnanya sesuai foto." }] },
  { id: 3, name: "Earphone Bluetooth TWS", cat: "elektronik", price: 89000, sold: 3021, stock: 150, rating: 4.6,
    desc: "Baterai tahan 6 jam, dilengkapi charging case. Bluetooth 5.0.",
    reviews: [{ user: "Doni_T", stars: 4, text: "Suara oke untuk harga segini." }, { user: "Wati_N", stars: 5, text: "Cepat sampai, kualitas bagus." }] },
  { id: 4, name: "Rak Serbaguna 4 Susun", cat: "rumah-tangga", price: 175000, sold: 412, stock: 25, rating: 4.9,
    desc: "Rak plastik kokoh, mudah dirakit sendiri. Muat banyak barang.",
    reviews: [{ user: "Sari_A", stars: 5, text: "Kuat dan gampang dipasang." }] },
  { id: 5, name: "Serum Niacinamide 10%", cat: "kecantikan", price: 65000, sold: 5230, stock: 300, rating: 4.8,
    desc: "Membantu mencerahkan dan meratakan warna kulit. Cocok untuk kulit berminyak.",
    reviews: [{ user: "Fitri_L", stars: 5, text: "Cocok di kulitku, gak bikin jerawat." }, { user: "Nadia_P", stars: 4, text: "Hasil terlihat setelah 2 minggu." }] },
  { id: 6, name: "Keripik Singkong Balado 250g", cat: "makanan", price: 22000, sold: 2100, stock: 200, rating: 4.7,
    desc: "Pedas manis gurih, dikemas fresh setiap hari.",
    reviews: [{ user: "Agus_W", stars: 5, text: "Pedasnya pas, renyah terus." }] },
  { id: 7, name: "Celana Chino Slimfit", cat: "fashion-pria", price: 98000, sold: 670, stock: 60, rating: 4.5,
    desc: "Bahan stretch nyaman dipakai kerja maupun santai.",
    reviews: [{ user: "Iman_R", stars: 4, text: "Ukurannya pas, bahan lumayan tebal." }] },
  { id: 8, name: "Blouse Satin Lengan Panjang", cat: "fashion-wanita", price: 87000, sold: 990, stock: 55, rating: 4.6,
    desc: "Bahan satin jatuh, cocok untuk kerja maupun acara formal.",
    reviews: [{ user: "Dewi_S", stars: 5, text: "Elegan banget, adem juga." }] },
  { id: 9, name: "Power Bank 10000mAh", cat: "elektronik", price: 115000, sold: 1800, stock: 90, rating: 4.7,
    desc: "Fast charging, dual output, indikator LED baterai.",
    reviews: [{ user: "Yoga_P", stars: 5, text: "Ngecas cepat, awet baterainya." }] },
  { id: 10, name: "Set Wajan Anti Lengket", cat: "rumah-tangga", price: 210000, sold: 340, stock: 30, rating: 4.8,
    desc: "1 set isi 3 ukuran, lapisan anti lengket tahan lama.",
    reviews: [{ user: "Lina_M", stars: 5, text: "Gak lengket sama sekali, mudah dicuci." }] },
  { id: 11, name: "Lip Cream Matte 12 Warna", cat: "kecantikan", price: 35000, sold: 4100, stock: 250, rating: 4.6,
    desc: "Tahan lama, tidak kering di bibir, pigmentasi bagus.",
    reviews: [{ user: "Putri_A", stars: 4, text: "Warnanya kece, gak lengket." }] },
  { id: 12, name: "Kopi Robusta Bubuk 500g", cat: "makanan", price: 48000, sold: 1560, stock: 120, rating: 4.9,
    desc: "Kopi asli petani lokal, digiling fresh sesuai pesanan.",
    reviews: [{ user: "Hendra_K", stars: 5, text: "Aromanya kuat, rasa mantap." }] },
].map(p => ({ ...p, seller: "Toko Berkah Jaya" })));

function Stars({ value, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={size} fill={i <= Math.round(value) ? "#FBBF24" : "none"} stroke={i <= Math.round(value) ? "#FBBF24" : "#D1D5DB"} />
      ))}
    </div>
  );
}

function money(n) {
  return "Rp" + n.toLocaleString("id-ID");
}

export default function LapakApp() {
  const [config, setConfig] = useState({
    name: "dHie_izZy Store",
    tagline: "Belanja hemat, langsung dari pelapak lokal",
    accent: "#5B3FA0",
    banner: "Gratis Ongkir Belanja Hari Ini!",
    categories: CATS,
    shipping: [
      { id: "reguler", label: "Reguler (2-4 hari)", price: 12000 },
      { id: "express", label: "Express (1 hari)", price: 25000 },
      { id: "hemat", label: "Hemat (5-7 hari)", price: 8000 },
    ],
    payments: ["Transfer Bank", "QRIS", "COD (Bayar di Tempat)", "Saldo Lapak"],
  });

  const [products, setProducts] = useState(seed());
  const [view, setView] = useState("home"); // home | product | cart | checkout | chat | seller | admin
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [cart, setCart] = useState([]); // {id, qty}
  const [orders, setOrders] = useState([]);
  const [shipSel, setShipSel] = useState(config.shipping[0].id);
  const [paySel, setPaySel] = useState(config.payments[0]);
  const [chats, setChats] = useState({
    "Toko Berkah Jaya": [
      { from: "seller", text: "Halo kak, ada yang bisa dibantu? 😊" },
    ],
  });
  const [chatInput, setChatInput] = useState("");
  const [activeChat, setActiveChat] = useState("Toko Berkah Jaya");
  const [newProduct, setNewProduct] = useState({ name: "", price: "", cat: CATS[0].id, stock: "", desc: "" });
  const [orderDone, setOrderDone] = useState(false);

  const accent = config.accent;

  const filtered = products.filter(p =>
    (activeCat === "all" || p.cat === activeCat) &&
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const cartItems = cart.map(c => ({ ...c, product: products.find(p => p.id === c.id) })).filter(c => c.product);
  const cartCount = cartItems.reduce((s, c) => s + c.qty, 0);
  const subtotal = cartItems.reduce((s, c) => s + c.qty * c.product.price, 0);
  const shipCost = config.shipping.find(s => s.id === shipSel)?.price || 0;
  const total = subtotal + shipCost;

  function addToCart(id, qty = 1) {
    setCart(prev => {
      const existing = prev.find(c => c.id === id);
      if (existing) return prev.map(c => c.id === id ? { ...c, qty: c.qty + qty } : c);
      return [...prev, { id, qty }];
    });
  }
  function setQty(id, qty) {
    if (qty <= 0) { setCart(prev => prev.filter(c => c.id !== id)); return; }
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty } : c));
  }
  function removeFromCart(id) { setCart(prev => prev.filter(c => c.id !== id)); }

  function placeOrder() {
    setOrders(prev => [...prev, { id: Date.now(), items: cartItems, total, date: new Date().toLocaleDateString("id-ID") }]);
    setCart([]);
    setOrderDone(true);
  }

  function sendChat() {
    if (!chatInput.trim()) return;
    setChats(prev => ({
      ...prev,
      [activeChat]: [...(prev[activeChat] || []), { from: "buyer", text: chatInput }],
    }));
    setChatInput("");
    setTimeout(() => {
      setChats(prev => ({
        ...prev,
        [activeChat]: [...(prev[activeChat] || []), { from: "seller", text: "Baik kak, ditunggu ya pesanannya. Terima kasih sudah mampir! 🙏" }],
      }));
    }, 700);
  }

  function addReview(productId, stars, text) {
    setProducts(prev => prev.map(p => {
      if (p.id !== productId) return p;
      const reviews = [...p.reviews, { user: "Anda", stars, text }];
      const rating = Number((reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1));
      return { ...p, reviews, rating };
    }));
  }

  function addNewProduct() {
    if (!newProduct.name || !newProduct.price) return;
    setProducts(prev => [...prev, {
      id: Date.now(), name: newProduct.name, cat: newProduct.cat,
      price: Number(newProduct.price), stock: Number(newProduct.stock) || 0,
      sold: 0, rating: 0, desc: newProduct.desc || "Belum ada deskripsi.",
      reviews: [], seller: config.name,
    }]);
    setNewProduct({ name: "", price: "", cat: CATS[0].id, stock: "", desc: "" });
  }

  function removeProduct(id) { setProducts(prev => prev.filter(p => p.id !== id)); }

  const selectedProduct = products.find(p => p.id === selectedId);
  const myProducts = products.filter(p => p.seller === config.name);
  const myOrders = orders;
  const totalSold = myProducts.reduce((s, p) => s + p.sold, 0);
  const avgRating = myProducts.length ? (myProducts.reduce((s, p) => s + p.rating, 0) / myProducts.length).toFixed(1) : "-";

  const NavBtn = ({ id, icon: Icon, label, badge }) => (
    <button
      onClick={() => setView(id)}
      className="relative flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg transition-colors"
      style={{ color: view === id ? accent : "#6B7280", background: view === id ? accent + "14" : "transparent" }}
    >
      <Icon size={20} />
      <span className="text-[11px] font-medium">{label}</span>
      {badge > 0 && (
        <span className="absolute -top-1 -right-1 text-[10px] text-white rounded-full min-w-[16px] h-4 px-1 flex items-center justify-center font-bold" style={{ background: accent }}>
          {badge}
        </span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      {/* Header */}
      <div className="text-white sticky top-0 z-20" style={{ background: accent }}>
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => setView("home")} className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-lg font-bold">🛍️</div>
            <div className="hidden sm:block text-left">
              <div className="font-extrabold leading-tight text-lg">{config.name}</div>
              <div className="text-[11px] text-white/80 leading-tight">{config.tagline}</div>
            </div>
          </button>
          <div className="flex-1 flex items-center bg-white rounded-lg px-3 py-2 gap-2">
            <Search size={16} className="text-gray-400 shrink-0" />
            <input
              value={query}
              onChange={e => { setQuery(e.target.value); setView("home"); }}
              placeholder="Cari produk di lapak ini..."
              className="w-full outline-none text-sm text-gray-800"
            />
          </div>
        </div>
      </div>

      {/* Bottom-style nav bar (kept top, but as its own row for clarity) */}
      <div className="bg-white border-b border-gray-200 sticky top-[92px] sm:top-[96px] z-10">
        <div className="max-w-5xl mx-auto px-4 flex items-center gap-1 py-2 overflow-x-auto">
          <NavBtn id="home" icon={Store} label="Belanja" />
          <NavBtn id="cart" icon={ShoppingCart} label="Keranjang" badge={cartCount} />
          <NavBtn id="chat" icon={MessageCircle} label="Pesan" />
          <NavBtn id="seller" icon={Package} label="Toko Saya" />
          <NavBtn id="admin" icon={Settings} label="Pengaturan" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto w-full px-4 py-4 flex-1">
        {/* HOME */}
        {view === "home" && (
          <div>
            <div className="rounded-xl p-5 mb-4 text-white font-bold text-lg flex items-center justify-between" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}CC)` }}>
              <span>{config.banner}</span>
              <Tag size={28} className="opacity-80" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-3 mb-2">
              <button onClick={() => setActiveCat("all")} className="shrink-0 px-3 py-2 rounded-full text-sm font-medium border"
                style={activeCat === "all" ? { background: accent, color: "white", borderColor: accent } : { borderColor: "#E5E7EB", color: "#374151" }}>
                Semua
              </button>
              {config.categories.map(c => (
                <button key={c.id} onClick={() => setActiveCat(c.id)} className="shrink-0 px-3 py-2 rounded-full text-sm font-medium border flex items-center gap-1"
                  style={activeCat === c.id ? { background: accent, color: "white", borderColor: accent } : { borderColor: "#E5E7EB", color: "#374151" }}>
                  <span>{c.emoji}</span>{c.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filtered.map(p => {
                const cat = config.categories.find(c => c.id === p.cat);
                return (
                  <button key={p.id} onClick={() => { setSelectedId(p.id); setView("product"); }}
                    className="bg-white rounded-xl overflow-hidden border border-gray-100 text-left hover:shadow-md transition-shadow">
                    <div className="aspect-square flex items-center justify-center text-5xl" style={{ background: accent + "12" }}>
                      {cat?.emoji || "📦"}
                    </div>
                    <div className="p-2.5">
                      <div className="text-sm font-medium line-clamp-2 leading-snug h-10">{p.name}</div>
                      <div className="font-bold mt-1" style={{ color: accent }}>{money(p.price)}</div>
                      <div className="flex items-center justify-between mt-1 text-[11px] text-gray-500">
                        <span className="flex items-center gap-0.5"><Star size={11} fill="#FBBF24" stroke="#FBBF24" />{p.rating || "Baru"}</span>
                        <span>Terjual {p.sold}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
              {filtered.length === 0 && <div className="col-span-full text-center text-gray-400 py-10">Produk tidak ditemukan.</div>}
            </div>
          </div>
        )}

        {/* PRODUCT DETAIL */}
        {view === "product" && selectedProduct && (
          <ProductDetail
            p={selectedProduct}
            accent={accent}
            cat={config.categories.find(c => c.id === selectedProduct.cat)}
            onBack={() => setView("home")}
            onAdd={(qty) => { addToCart(selectedProduct.id, qty); setView("cart"); }}
            onChat={() => { setActiveChat(selectedProduct.seller); setChats(prev => prev[selectedProduct.seller] ? prev : { ...prev, [selectedProduct.seller]: [{ from: "seller", text: "Halo kak, ada yang bisa dibantu? 😊" }] }); setView("chat"); }}
            onReview={(stars, text) => addReview(selectedProduct.id, stars, text)}
          />
        )}

        {/* CART */}
        {view === "cart" && (
          <div>
            <h2 className="text-lg font-bold mb-3">Keranjang Belanja</h2>
            {cartItems.length === 0 ? (
              <div className="text-center text-gray-400 py-16">
                <ShoppingCart size={40} className="mx-auto mb-2 opacity-40" />
                Keranjang masih kosong.
              </div>
            ) : (
              <div className="space-y-2">
                {cartItems.map(c => {
                  const cat = config.categories.find(x => x.id === c.product.cat);
                  return (
                    <div key={c.id} className="bg-white rounded-xl border border-gray-100 p-3 flex items-center gap-3">
                      <div className="w-14 h-14 rounded-lg flex items-center justify-center text-2xl shrink-0" style={{ background: accent + "12" }}>{cat?.emoji}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{c.product.name}</div>
                        <div className="font-bold text-sm" style={{ color: accent }}>{money(c.product.price)}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setQty(c.id, c.qty - 1)} className="w-7 h-7 rounded-full border flex items-center justify-center"><Minus size={13} /></button>
                        <span className="w-5 text-center text-sm">{c.qty}</span>
                        <button onClick={() => setQty(c.id, c.qty + 1)} className="w-7 h-7 rounded-full border flex items-center justify-center"><Plus size={13} /></button>
                      </div>
                      <button onClick={() => removeFromCart(c.id)} className="text-gray-400 hover:text-red-500 shrink-0"><Trash2 size={17} /></button>
                    </div>
                  );
                })}
                <div className="bg-white rounded-xl border border-gray-100 p-4 mt-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500">Subtotal ({cartCount} barang)</div>
                    <div className="font-bold text-lg" style={{ color: accent }}>{money(subtotal)}</div>
                  </div>
                  <button onClick={() => setView("checkout")} className="px-5 py-2.5 rounded-lg text-white font-semibold" style={{ background: accent }}>
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* CHECKOUT */}
        {view === "checkout" && !orderDone && (
          <div className="max-w-xl">
            <button onClick={() => setView("cart")} className="flex items-center gap-1 text-sm text-gray-500 mb-3"><ChevronLeft size={16} />Kembali</button>
            <h2 className="text-lg font-bold mb-3">Checkout</h2>
            <div className="bg-white rounded-xl border border-gray-100 p-4 mb-3">
              <div className="flex items-center gap-2 font-semibold text-sm mb-2"><Truck size={16} style={{ color: accent }} />Metode Pengiriman</div>
              {config.shipping.map(s => (
                <label key={s.id} className="flex items-center justify-between py-2 text-sm cursor-pointer border-b last:border-0 border-gray-50">
                  <span className="flex items-center gap-2">
                    <input type="radio" checked={shipSel === s.id} onChange={() => setShipSel(s.id)} style={{ accentColor: accent }} />
                    {s.label}
                  </span>
                  <span>{money(s.price)}</span>
                </label>
              ))}
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-4 mb-3">
              <div className="flex items-center gap-2 font-semibold text-sm mb-2"><Wallet size={16} style={{ color: accent }} />Metode Pembayaran</div>
              {config.payments.map(m => (
                <label key={m} className="flex items-center gap-2 py-2 text-sm cursor-pointer border-b last:border-0 border-gray-50">
                  <input type="radio" checked={paySel === m} onChange={() => setPaySel(m)} style={{ accentColor: accent }} />
                  {m}
                </label>
              ))}
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-4 mb-4 text-sm space-y-1">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Ongkos Kirim</span><span>{money(shipCost)}</span></div>
              <div className="flex justify-between font-bold text-base pt-1 border-t border-gray-100 mt-1"><span>Total</span><span style={{ color: accent }}>{money(total)}</span></div>
            </div>
            <button onClick={placeOrder} className="w-full py-3 rounded-lg text-white font-semibold" style={{ background: accent }}>
              Buat Pesanan
            </button>
          </div>
        )}
        {view === "checkout" && orderDone && (
          <div className="max-w-md mx-auto text-center py-16">
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white mb-4" style={{ background: accent }}><Check size={30} /></div>
            <div className="font-bold text-lg mb-1">Pesanan Berhasil Dibuat!</div>
            <div className="text-sm text-gray-500 mb-5">Terima kasih sudah belanja di {config.name}.</div>
            <button onClick={() => { setOrderDone(false); setView("home"); }} className="px-5 py-2.5 rounded-lg text-white font-semibold" style={{ background: accent }}>Lanjut Belanja</button>
          </div>
        )}

        {/* CHAT */}
        {view === "chat" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 h-[60vh]">
            <div className="sm:col-span-1 bg-white rounded-xl border border-gray-100 overflow-y-auto">
              {Object.keys(chats).map(name => (
                <button key={name} onClick={() => setActiveChat(name)} className="w-full text-left px-3 py-3 border-b border-gray-50 flex items-center gap-2"
                  style={{ background: activeChat === name ? accent + "10" : "transparent" }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: accent }}>{name[0]}</div>
                  <div className="text-sm font-medium truncate">{name}</div>
                </button>
              ))}
            </div>
            <div className="sm:col-span-2 bg-white rounded-xl border border-gray-100 flex flex-col">
              <div className="px-4 py-3 border-b border-gray-100 font-semibold text-sm">{activeChat}</div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {(chats[activeChat] || []).map((m, i) => (
                  <div key={i} className={`max-w-[75%] px-3 py-2 rounded-xl text-sm ${m.from === "buyer" ? "ml-auto text-white" : "bg-gray-100 text-gray-700"}`}
                    style={m.from === "buyer" ? { background: accent } : {}}>
                    {m.text}
                  </div>
                ))}
              </div>
              <div className="p-2 border-t border-gray-100 flex gap-2">
                <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()}
                  placeholder="Tulis pesan..." className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none" />
                <button onClick={sendChat} className="px-4 rounded-lg text-white text-sm font-semibold" style={{ background: accent }}>Kirim</button>
              </div>
            </div>
          </div>
        )}

        {/* SELLER / TOKO SAYA */}
        {view === "seller" && (
          <div>
            <div className="bg-white rounded-xl border border-gray-100 p-4 mb-4 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold" style={{ background: accent }}>{config.name[0]}</div>
              <div className="flex-1">
                <div className="font-bold">{config.name}</div>
                <div className="text-xs text-gray-500">{myProducts.length} produk · {totalSold} terjual · ⭐ {avgRating}</div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-4 mb-4">
              <div className="font-semibold text-sm mb-3 flex items-center gap-2"><ImagePlus size={16} style={{ color: accent }} />Tambah Produk Baru</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
                <input placeholder="Nama produk" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none" />
                <input placeholder="Harga (Rp)" type="number" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none" />
                <select value={newProduct.cat} onChange={e => setNewProduct({ ...newProduct, cat: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none">
                  {config.categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
                <input placeholder="Stok" type="number" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none" />
              </div>
              <textarea placeholder="Deskripsi singkat" value={newProduct.desc} onChange={e => setNewProduct({ ...newProduct, desc: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none w-full mb-2" rows={2} />
              <button onClick={addNewProduct} className="px-4 py-2 rounded-lg text-white text-sm font-semibold" style={{ background: accent }}>Tambahkan Produk</button>
            </div>

            <div className="font-semibold text-sm mb-2">Produk Toko Saya</div>
            <div className="space-y-2">
              {myProducts.map(p => {
                const cat = config.categories.find(c => c.id === p.cat);
                return (
                  <div key={p.id} className="bg-white rounded-xl border border-gray-100 p-3 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center text-xl shrink-0" style={{ background: accent + "12" }}>{cat?.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{p.name}</div>
                      <div className="text-xs text-gray-500">{money(p.price)} · Stok {p.stock} · Terjual {p.sold}</div>
                    </div>
                    <button onClick={() => removeProduct(p.id)} className="text-gray-400 hover:text-red-500"><Trash2 size={16} /></button>
                  </div>
                );
              })}
              {myProducts.length === 0 && <div className="text-center text-gray-400 py-8 text-sm">Belum ada produk. Tambahkan di atas.</div>}
            </div>

            {myOrders.length > 0 && (
              <div className="mt-5">
                <div className="font-semibold text-sm mb-2">Pesanan Masuk (demo)</div>
                <div className="space-y-2">
                  {myOrders.map(o => (
                    <div key={o.id} className="bg-white rounded-xl border border-gray-100 p-3 text-sm flex justify-between">
                      <span>{o.items.length} produk · {o.date}</span>
                      <span className="font-semibold" style={{ color: accent }}>{money(o.total)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ADMIN / MASTER SETTINGS */}
        {view === "admin" && (
          <AdminPanel config={config} setConfig={setConfig} accent={accent} />
        )}
      </div>

      <div className="text-center text-xs text-gray-400 py-4">Prototipe demo — data tidak tersimpan permanen.</div>
    </div>
  );
}

function ProductDetail({ p, accent, cat, onBack, onAdd, onChat, onReview }) {
  const [qty, setQty] = useState(1);
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");

  return (
    <div className="max-w-3xl">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-gray-500 mb-3"><ChevronLeft size={16} />Kembali</button>
      <div className="bg-white rounded-xl border border-gray-100 p-4 sm:flex gap-5">
        <div className="w-full sm:w-52 h-52 rounded-xl flex items-center justify-center text-7xl shrink-0 mb-3 sm:mb-0" style={{ background: accent + "12" }}>{cat?.emoji || "📦"}</div>
        <div className="flex-1">
          <div className="text-lg font-bold mb-1">{p.name}</div>
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
            <span className="flex items-center gap-1"><Star size={14} fill="#FBBF24" stroke="#FBBF24" />{p.rating || "Baru"}</span>
            <span>Terjual {p.sold}</span>
            <span>Stok {p.stock}</span>
          </div>
          <div className="text-2xl font-extrabold mb-3" style={{ color: accent }}>{money(p.price)}</div>
          <p className="text-sm text-gray-600 mb-4">{p.desc}</p>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm">Jumlah:</span>
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-7 h-7 rounded-full border flex items-center justify-center"><Minus size={13} /></button>
            <span className="w-6 text-center">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="w-7 h-7 rounded-full border flex items-center justify-center"><Plus size={13} /></button>
          </div>
          <div className="flex gap-2">
            <button onClick={() => onAdd(qty)} className="px-5 py-2.5 rounded-lg text-white font-semibold flex items-center gap-2" style={{ background: accent }}>
              <ShoppingCart size={16} />Masukkan Keranjang
            </button>
            <button onClick={onChat} className="px-5 py-2.5 rounded-lg border font-semibold flex items-center gap-2" style={{ borderColor: accent, color: accent }}>
              <MessageCircle size={16} />Chat Penjual
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-4 mt-4">
        <div className="font-semibold text-sm mb-3">Ulasan Pembeli ({p.reviews.length})</div>
        <div className="space-y-3 mb-4">
          {p.reviews.map((r, i) => (
            <div key={i} className="border-b border-gray-50 pb-2 last:border-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{r.user}</span>
                <Stars value={r.stars} size={13} />
              </div>
              <div className="text-sm text-gray-600 mt-0.5">{r.text}</div>
            </div>
          ))}
          {p.reviews.length === 0 && <div className="text-sm text-gray-400">Belum ada ulasan.</div>}
        </div>
        <div className="border-t border-gray-100 pt-3">
          <div className="text-xs font-medium text-gray-500 mb-1">Beri ulasan Anda</div>
          <div className="flex items-center gap-2 mb-2">
            {[1, 2, 3, 4, 5].map(i => (
              <button key={i} onClick={() => setStars(i)}>
                <Star size={18} fill={i <= stars ? "#FBBF24" : "none"} stroke={i <= stars ? "#FBBF24" : "#D1D5DB"} />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={text} onChange={e => setText(e.target.value)} placeholder="Tulis ulasan singkat..." className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none" />
            <button onClick={() => { if (text.trim()) { onReview(stars, text); setText(""); } }} className="px-4 rounded-lg text-white text-sm font-semibold" style={{ background: accent }}>Kirim</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminPanel({ config, setConfig, accent }) {
  const [local, setLocal] = useState(config);
  const [newCat, setNewCat] = useState({ label: "", emoji: "🛒" });
  const [newShip, setNewShip] = useState({ label: "", price: "" });
  const [newPay, setNewPay] = useState("");

  function save() { setConfig(local); }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="space-y-4">
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <div className="font-semibold text-sm mb-3 flex items-center gap-2"><Store size={16} style={{ color: accent }} />Identitas Toko</div>
          <label className="text-xs text-gray-500">Nama Toko</label>
          <input value={local.name} onChange={e => setLocal({ ...local, name: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none mb-2 mt-1" />
          <label className="text-xs text-gray-500">Tagline</label>
          <input value={local.tagline} onChange={e => setLocal({ ...local, tagline: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none mb-2 mt-1" />
          <label className="text-xs text-gray-500">Teks Banner Promo</label>
          <input value={local.banner} onChange={e => setLocal({ ...local, banner: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none mt-1" />
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <div className="font-semibold text-sm mb-3 flex items-center gap-2"><Pencil size={16} style={{ color: accent }} />Warna Aksen Toko</div>
          <div className="flex gap-2">
            {SWATCHES.map(c => (
              <button key={c} onClick={() => setLocal({ ...local, accent: c })} className="w-9 h-9 rounded-full border-2" style={{ background: c, borderColor: local.accent === c ? "#111827" : "transparent" }} />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <div className="font-semibold text-sm mb-3">Kategori Produk</div>
          <div className="space-y-1 mb-3">
            {local.categories.map(c => (
              <div key={c.id} className="flex items-center justify-between text-sm py-1">
                <span>{c.emoji} {c.label}</span>
                <button onClick={() => setLocal({ ...local, categories: local.categories.filter(x => x.id !== c.id) })} className="text-gray-400 hover:text-red-500"><X size={14} /></button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input placeholder="Emoji" value={newCat.emoji} onChange={e => setNewCat({ ...newCat, emoji: e.target.value })} className="w-16 border border-gray-200 rounded-lg px-2 py-2 text-sm outline-none" />
            <input placeholder="Nama kategori" value={newCat.label} onChange={e => setNewCat({ ...newCat, label: e.target.value })} className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none" />
            <button onClick={() => { if (newCat.label) { setLocal({ ...local, categories: [...local.categories, { id: "c" + Date.now(), ...newCat }] }); setNewCat({ label: "", emoji: "🛒" }); } }} className="px-3 rounded-lg text-white text-sm" style={{ background: accent }}><Plus size={15} /></button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <div className="font-semibold text-sm mb-3 flex items-center gap-2"><Truck size={16} style={{ color: accent }} />Opsi Pengiriman</div>
          <div className="space-y-1 mb-3">
            {local.shipping.map(s => (
              <div key={s.id} className="flex items-center justify-between text-sm py-1">
                <span>{s.label} — {money(s.price)}</span>
                <button onClick={() => setLocal({ ...local, shipping: local.shipping.filter(x => x.id !== s.id) })} className="text-gray-400 hover:text-red-500"><X size={14} /></button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input placeholder="Nama opsi" value={newShip.label} onChange={e => setNewShip({ ...newShip, label: e.target.value })} className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none" />
            <input placeholder="Harga" type="number" value={newShip.price} onChange={e => setNewShip({ ...newShip, price: e.target.value })} className="w-24 border border-gray-200 rounded-lg px-2 py-2 text-sm outline-none" />
            <button onClick={() => { if (newShip.label) { setLocal({ ...local, shipping: [...local.shipping, { id: "s" + Date.now(), label: newShip.label, price: Number(newShip.price) || 0 }] }); setNewShip({ label: "", price: "" }); } }} className="px-3 rounded-lg text-white text-sm" style={{ background: accent }}><Plus size={15} /></button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <div className="font-semibold text-sm mb-3 flex items-center gap-2"><Wallet size={16} style={{ color: accent }} />Metode Pembayaran</div>
          <div className="space-y-1 mb-3">
            {local.payments.map(m => (
              <div key={m} className="flex items-center justify-between text-sm py-1">
                <span>{m}</span>
                <button onClick={() => setLocal({ ...local, payments: local.payments.filter(x => x !== m) })} className="text-gray-400 hover:text-red-500"><X size={14} /></button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input placeholder="Nama metode pembayaran" value={newPay} onChange={e => setNewPay(e.target.value)} className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none" />
            <button onClick={() => { if (newPay) { setLocal({ ...local, payments: [...local.payments, newPay] }); setNewPay(""); } }} className="px-3 rounded-lg text-white text-sm" style={{ background: accent }}><Plus size={15} /></button>
          </div>
        </div>

        <button onClick={save} className="w-full py-3 rounded-lg text-white font-semibold flex items-center justify-center gap-2" style={{ background: accent }}>
          <Check size={16} />Simpan Semua Pengaturan
        </button>
        <div className="text-xs text-gray-400 text-center">Perubahan langsung terlihat di halaman "Belanja" dan "Checkout".</div>
      </div>
    </div>
  );
}

