"use client";

import { useMemo, useState } from "react";
import { ASIA_GROUP_DATA, ProductItem } from "@/data/asiaGroupData";
import {
  Check,
  ClipboardList,
  Factory,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";

const PRODUCT_CATEGORIES = [
  "Semua",
  "Galon & Minuman",
  "Jerigen & Pail",
  "Logistik & Industri",
  "Keselamatan Jalan",
  "Toples Makanan & Bumbu",
] as const;

export function VariantD() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PRODUCT_CATEGORIES)[number]>("Semua");
  const [selectedMaterial, setSelectedMaterial] = useState<string>("Semua");
  const [rfqItems, setRfqItems] = useState<ProductItem[]>([]);
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  const filteredProducts = useMemo(() => {
    return ASIA_GROUP_DATA.products.filter((p) => {
      if (selectedCategory !== "Semua" && p.category !== selectedCategory) {
        return false;
      }
      if (
        selectedMaterial !== "Semua" &&
        !p.material.toLowerCase().includes(selectedMaterial.toLowerCase())
      ) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.entity.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [searchQuery, selectedCategory, selectedMaterial]);

  const toggleRfqItem = (product: ProductItem) => {
    setRfqSubmitted(false);
    setRfqItems((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.filter((i) => i.id !== product.id)
        : [...prev, product]
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 pb-24">
      {/* B2B Procurement Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={ASIA_GROUP_DATA.brand.logo}
              alt="Asia Group"
              className="h-9 w-auto object-contain"
            />
            <div className="hidden sm:block border-l border-slate-200 pl-3">
              <div className="text-xs font-bold text-[#0B2C59]">
                Portal B2B Kemasan, Resin &amp; Mesin
              </div>
              <div className="text-[11px] text-slate-500">
                ISO 9001 · HACCP · Halal · Food Grade · TKDN 48,51%
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#var-d-supply"
              className="hidden md:inline-block text-xs font-semibold text-slate-600 hover:text-[#0B2C59]"
            >
              Resin &amp; Mesin
            </a>
            <a
              href="#var-d-trust"
              className="hidden md:inline-block text-xs font-semibold text-slate-600 hover:text-[#0B2C59]"
            >
              Sertifikasi
            </a>
            <button
              type="button"
              onClick={() => setRfqOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B2C59] text-white text-xs font-bold hover:bg-blue-900 transition cursor-pointer"
            >
              <ClipboardList className="h-4 w-4 text-amber-300" />
              Daftar Sampel / RFQ ({rfqItems.length})
            </button>
          </div>
        </div>
      </header>

      {/* Procurement Hero & Live Search */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              <PackageCheck className="h-3.5 w-3.5" />
              40+ Tahun Manufaktur · Ekspor ke 8 Negara
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2C59] leading-tight">
              Temukan Kemasan Plastik Bersertifikat, Palet Industri, Resin &amp; Mesin Blow-Molding
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Pasokan langsung dari entitas Asia Group: CV Asia (Surabaya), PT
              Asia Pramulia Tbk (Sidoarjo &amp; Gunung Gangsir), PT Bioplast
              Unggul (Tangerang), PT Asia Plastik (Daur Ulang), Siaplast
              (Resin), JIM (Mesin), dan YJM (Geosintetik).
            </p>

            {/* Search Input */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <div className="relative flex-1">
                <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari galon, jerigen, palet, toples bumbu PET, traffic cone..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0B2C59]"
                />
              </div>
              <select
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                aria-label="Saring berdasarkan material resin"
                className="px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white font-medium text-slate-700"
              >
                <option value="Semua">Semua Polimer</option>
                <option value="PET">PET</option>
                <option value="HDPE">HDPE</option>
                <option value="PP">PP</option>
              </select>
            </div>
          </div>

          {/* Quick Trust Snapshot */}
          <div className="lg:col-span-5 bg-[#0B2C59] text-white rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                Ringkasan Kepatuhan Mutu
              </span>
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {ASIA_GROUP_DATA.certifications.map((c) => (
                <div
                  key={c.id}
                  className="bg-white/10 rounded-lg p-2.5 border border-white/10"
                >
                  <div className="font-bold">{c.name}</div>
                  <div className="text-[11px] text-sky-200 truncate">
                    {c.holder}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Filter Bar & 24-Product Grid */}
      <section className="max-w-7xl mx-auto px-5 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#0B2C59] text-white border-[#0B2C59]"
                    : "bg-white text-slate-700 border-slate-300 hover:border-[#0B2C59]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="text-xs text-slate-500 font-medium">
            Menampilkan {filteredProducts.length} dari {ASIA_GROUP_DATA.products.length} item katalog
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => {
            const added = rfqItems.some((i) => i.id === product.id);
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-white/95 text-[#0B2C59] text-[10px] font-bold px-2 py-0.5 rounded-full border border-slate-200">
                      {product.material}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] font-semibold text-rose-600">
                      {product.category}
                    </div>
                    <h3 className="font-bold text-sm text-[#0B2C59] mt-0.5">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500 truncate">
                    {product.entity}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleRfqItem(product)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition shrink-0 cursor-pointer ${
                      added
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-[#0B2C59] hover:bg-[#0B2C59] hover:text-white"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Ditambahkan
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" /> Tambah RFQ
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Raw Material, Machinery & Civil Solutions Strip */}
      <section id="var-d-supply" className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="font-display text-2xl font-bold text-[#0B2C59] mb-2">
            Bahan Baku, Daur Ulang, Mesin &amp; Geosintetik
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Selain kemasan jadi, Asia Group juga memasok resin plastik, cacahan
            dan pelet daur ulang, mesin PET blow-molding, serta sistem
            infrastruktur sipil.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ASIA_GROUP_DATA.subsidiaries
              .filter((s) => s.category !== "Manufaktur Plastik")
              .map((sub) => (
                <div
                  key={sub.id}
                  className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={sub.photo}
                      alt={sub.name}
                      className="h-36 w-full object-cover"
                    />
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-rose-600">
                          {sub.category}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          Sejak {sub.established}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-[#0B2C59] mt-1">
                        {sub.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5">
                        {sub.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 flex flex-wrap gap-1">
                    {sub.materialsOrFocus.slice(0, 4).map((m) => (
                      <span
                        key={m}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Enterprise Customers, Certifications & Founder Summary */}
      <section id="var-d-trust" className="max-w-7xl mx-auto px-5 py-12 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-display text-xl font-bold text-[#0B2C59] mb-4">
              Dipercaya oleh Pemimpin Industri
            </h3>
            <img
              src={ASIA_GROUP_DATA.customersGridImage}
              alt="Logo Pelanggan Asia Group"
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <div className="flex items-center gap-3">
              <Factory className="h-5 w-5 text-[#0B2C59]" />
              <h3 className="font-display text-xl font-bold text-[#0B2C59]">
                Fasilitas Pabrik Manufaktur
              </h3>
            </div>
            <div className="space-y-3">
              {ASIA_GROUP_DATA.subsidiaries
                .filter((s) => s.category === "Manufaktur Plastik")
                .map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <img
                      src={m.logo}
                      alt={m.name}
                      className="h-10 w-10 object-contain bg-white rounded p-1 border border-slate-200"
                    />
                    <div>
                      <div className="font-bold text-sm text-[#0B2C59]">
                        {m.name} (Sejak {m.established})
                      </div>
                      <div className="text-xs text-slate-600">{m.location}</div>
                    </div>
                  </div>
                ))}
            </div>

            <div className="pt-4 border-t border-slate-200 text-xs text-slate-600 space-y-1.5">
              <div className="font-bold text-[#0B2C59]">
                Kantor Pusat &amp; Permintaan Penawaran
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                {ASIA_GROUP_DATA.contact.address}
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                {ASIA_GROUP_DATA.contact.phone} · Faks:{" "}
                {ASIA_GROUP_DATA.contact.fax}
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                {ASIA_GROUP_DATA.contact.email} ·{" "}
                {ASIA_GROUP_DATA.contact.website}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide-Over RFQ Drawer (Read-only Prototype Stub) */}
      {rfqOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B2C59]">
                    Daftar Permintaan Sampel &amp; RFQ
                  </h3>
                  <p className="text-xs text-slate-500">
                    Simulasi prototipe — menampilkan alur permintaan penawaran B2B
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setRfqOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {rfqItems.length === 0 ? (
                <p className="text-sm text-slate-500 py-10 text-center">
                  Belum ada produk yang dipilih. Klik &ldquo;Tambah RFQ&rdquo;
                  pada kartu produk untuk melihat pratinjau permintaan B2B.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {rfqItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-12 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-xs text-[#0B2C59] truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {item.material} · {item.entity}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleRfqItem(item)}
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              {rfqSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-xs">
                  Pratinjau permintaan penawaran disiapkan untuk{" "}
                  <strong>{ASIA_GROUP_DATA.contact.email}</strong> (
                  {rfqItems.length} item). Pada versi produksi, data ini akan
                  dikirim ke tim penjualan Asia Group.
                </div>
              ) : (
                <button
                  type="button"
                  disabled={rfqItems.length === 0}
                  onClick={() => setRfqSubmitted(true)}
                  className="w-full py-3 rounded-xl bg-[#0B2C59] text-white font-bold text-sm disabled:opacity-40 hover:bg-blue-900 transition cursor-pointer"
                >
                  Buat Pratinjau Permintaan ({rfqItems.length})
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
