import Image from "next/image";

const whatsappPhone = "905364319859";
const callPhone1 = "905364319859";
const callPhone2 = "905364319859";

const displayWhatsapp = "0536 431 98 59";
const displayCall1 = "0536 431 98 59";
const displayCall2 = "0536 431 98 59";

const address = "Kahta Karşıyaka Mahallesi El Kahtavi Cd. 44";

const whatsappOrder = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
  "Merhaba, Çiğköfteci Özcan Usta için sipariş vermek istiyorum."
)}`;

const featuredProducts = [
  {
    name: "Çiğ Köfte Dürüm",
    desc: "Taze lavaş, bol yeşillik, limon ve nar ekşisiyle hazırlanan klasik lezzet.",
    tag: "En sevilen",
    image: "/ilk.jpg",
  },
  {
    name: "Mega Çiğ Köfte Dürüm",
    desc: "Daha bol çiğ köfte ve doyurucu porsiyon isteyenler için özel dürüm.",
    tag: "Bol porsiyon",
    image: "/gorsel2.jpg",
  },
  {
    name: "Çiğ Köfte Porsiyon",
    desc: "Marul, limon, nar ekşisi ve yeşilliklerle servis edilen tabak lezzeti.",
    tag: "Klasik servis",
    image: "/gorsel3.jpg",
  },
  {
    name: "Aile Boyu Çiğ Köfte",
    desc: "Ev, misafir ve kalabalık sofralar için bol yeşillikli paylaşmalık paket.",
    tag: "Paylaşmalık",
    image: "/gorsel4.jpg",
  },
];

const menuGroups = [
  {
    title: "Çiğ Köfte Dürümler",
    items: [
      "Çiğ Köfte Dürüm",
      "Mega Çiğ Köfte Dürüm",
      "Double Çiğ Köfte Dürüm",
      "Bol Yeşillikli Dürüm",
      "Acılı Çiğ Köfte Dürüm",
      "Az Acılı Çiğ Köfte Dürüm",
    ],
  },
  {
    title: "Porsiyon & Paketler",
    items: [
      "Çiğ Köfte Porsiyon",
      "Yarım Kilo Çiğ Köfte",
      "1 Kilo Çiğ Köfte",
      "Aile Boyu Çiğ Köfte",
      "Karışık Çiğ Köfte Tabağı",
      "Bol Yeşillikli Paket",
    ],
  },
  {
    title: "Yan Ürünler",
    items: ["Lavaş", "Marul", "Limon", "Nar Ekşisi", "Acı Sos", "Turşu"],
  },
  {
    title: "İçecekler",
    items: [
      "Ayran",
      "Acılı Ayran",
      "Şalgam",
      "Acılı Şalgam",
      "Kola",
      "Fanta",
      "Pepsi",
      "Fuse Tea Şeftali",
      "Lipton Şeftali",
      "Su",
    ],
  },
];

const advantages = [
  "Taze hazırlanır",
  "Bol yeşillik",
  "Nar ekşili lezzet",
  "Paket servis",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f1df] text-[#2a1207]">
      <section className="relative px-4 pb-16 pt-5 sm:px-8 lg:px-20">
        <div className="absolute left-[-120px] top-[-100px] h-80 w-80 rounded-full bg-[#78b82a]/35 blur-3xl" />
        <div className="absolute right-[-100px] top-40 h-96 w-96 rounded-full bg-[#9b111e]/35 blur-3xl" />
        <div className="absolute bottom-20 left-1/3 h-80 w-80 rounded-full bg-[#f4b23c]/25 blur-3xl" />

        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-[1.7rem] border border-[#d7b98b] bg-[#fffaf0]/90 px-4 py-4 shadow-xl shadow-[#6b1f14]/10 backdrop-blur-xl sm:rounded-full sm:px-6">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#8f111b] sm:text-xs">
              Çiğköfteci Özcan Usta
            </p>
            <h1 className="text-base font-black text-[#2f1609] sm:text-2xl">
              Kahta Çiğ Köfte & Paket Servis
            </h1>
          </div>

          <div className="hidden items-center gap-6 text-sm font-black text-[#4f2410] md:flex">
            <a href="#menu" className="hover:text-[#8f111b]">
              Menü
            </a>
            <a href="#lezzetler" className="hover:text-[#8f111b]">
              Lezzetler
            </a>
            <a href="#iletisim" className="hover:text-[#8f111b]">
              İletişim
            </a>
          </div>

          <a
            href={`tel:+${callPhone1}`}
            className="rounded-full bg-[#8f111b] px-4 py-3 text-xs font-black text-white shadow-lg shadow-[#8f111b]/25 transition hover:scale-105 sm:px-6 sm:text-sm"
          >
            Ara
          </a>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-[#83b735]/30 bg-[#e8f5d4] px-4 py-2 text-xs font-black text-[#416b11] shadow-sm sm:text-sm">
              Çiğ köfte • Dürüm • Porsiyon • Aile boyu paket • Paket servis
            </p>

            <h2 className="max-w-3xl text-[2.55rem] font-black leading-[1.02] tracking-tight text-[#2f1609] sm:text-6xl lg:text-7xl">
              Taze, bol yeşillikli ve{" "}
              <span className="bg-gradient-to-r from-[#8f111b] via-[#b51b24] to-[#5f8f16] bg-clip-text text-transparent">
                nar ekşili
              </span>{" "}
              çiğ köfte lezzeti
            </h2>

            <p className="mt-6 max-w-2xl text-base font-semibold leading-8 text-[#5c3118] sm:text-lg">
              Çiğköfteci Özcan Usta’da çiğ köfte dürümden porsiyon servise,
              aile boyu paketlerden içecek seçeneklerine kadar taze, pratik ve
              lezzetli ürünler seni bekliyor. Sipariş ve detaylı bilgi için
              WhatsApp üzerinden bize ulaşabilirsiniz.
            </p>

            <div className="mt-8 grid gap-3 sm:flex">
              <a
                href={whatsappOrder}
                target="_blank"
                className="rounded-2xl bg-gradient-to-r from-[#8f111b] via-[#b51b24] to-[#5f8f16] px-7 py-4 text-center font-black text-white shadow-xl shadow-[#8f111b]/25 transition hover:-translate-y-1"
              >
                WhatsApp’tan Sipariş Ver
              </a>

              <a
                href="#menu"
                className="rounded-2xl border border-[#cfa36d] bg-[#fffaf0] px-7 py-4 text-center font-black text-[#8f111b] shadow-md transition hover:bg-[#f4ead3]"
              >
                Menüyü İncele
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {advantages.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#dcc195] bg-[#fffaf0]/85 p-4 text-center shadow-md shadow-[#7a3a10]/10"
                >
                  <p className="text-sm font-black text-[#3b210f]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-4 rounded-[3rem] bg-[#8f111b]/25 blur-3xl opacity-70" />
            <div className="relative overflow-hidden rounded-[2.2rem] bg-[#fffaf0] p-3 shadow-2xl shadow-[#6b1f14]/20 sm:rounded-[3rem]">
              <Image
                src="/ilk.jpg"
                alt="Çiğköfteci Özcan Usta çiğ köfte servisi"
                width={1000}
                height={750}
                priority
                className="h-[360px] w-full rounded-[1.8rem] object-cover sm:h-[520px] sm:rounded-[2.5rem]"
              />

              <div className="absolute left-5 top-5 rounded-2xl border border-[#ffffff]/50 bg-[#fffaf0]/92 px-4 py-3 shadow-xl backdrop-blur">
                <p className="text-xs font-black text-[#8f111b]">
                  Bugünün öne çıkanı
                </p>
                <p className="text-lg font-black text-[#2f1609]">
                  Çiğ Köfte Dürüm
                </p>
              </div>

              <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/50 bg-[#fffaf0]/94 p-5 shadow-xl backdrop-blur">
                <p className="text-sm font-black text-[#5f8f16]">
                  Taze ve bol yeşillikli
                </p>
                <h3 className="mt-1 text-2xl font-black text-[#2f1609]">
                  Özcan Usta lezzeti
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#5c3118]">
                  Taze lavaş, bol yeşillik, limon, nar ekşisi ve pratik sipariş
                  kolaylığı.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-r from-[#8f111b] via-[#b51b24] to-[#5f8f16] p-1 shadow-2xl shadow-[#6b1f14]/20">
          <div className="grid gap-4 rounded-[1.7rem] bg-[#fffaf0]/95 p-5 sm:grid-cols-3 sm:p-7">
            <div>
              <p className="text-sm font-black text-[#8f111b]">Hızlı Sipariş</p>
              <h3 className="mt-1 text-2xl font-black text-[#2f1609]">
                Çiğ köfte canın çektiyse bekleme
              </h3>
            </div>
            <p className="text-sm font-semibold leading-6 text-[#5c3118] sm:col-span-2">
              Dürüm, porsiyon, yarım kilo, 1 kilo ve aile boyu paket
              seçenekleriyle taze, doyurucu ve pratik bir menü sunuyoruz.
              Sipariş için WhatsApp’tan hemen ulaşabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      <section id="lezzetler" className="px-4 py-14 sm:px-8 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.3em] text-[#8f111b]">
                Öne Çıkanlar
              </p>
              <h3 className="mt-3 text-4xl font-black text-[#2f1609] sm:text-5xl">
                Çiğ köfte severler için özel lezzetler
              </h3>
            </div>
            <p className="max-w-md text-sm font-semibold leading-6 text-[#5c3118]">
              Dürümden aile boyu pakete kadar en çok tercih edilen çiğ köfte
              seçeneklerini buradan inceleyebilirsiniz.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((item) => (
              <article
                key={item.name}
                className="group overflow-hidden rounded-[2rem] border border-[#e1c79b] bg-[#fffaf0] shadow-xl shadow-[#6b1f14]/10 transition hover:-translate-y-2"
              >
                <div className="relative h-60">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#fffaf0] px-4 py-2 text-xs font-black text-[#8f111b] shadow-lg">
                    {item.tag}
                  </span>
                </div>

                <div className="p-5">
                  <h4 className="text-xl font-black text-[#2f1609]">
                    {item.name}
                  </h4>
                  <p className="mt-2 min-h-[48px] text-sm font-semibold leading-6 text-[#5c3118]">
                    {item.desc}
                  </p>
                  <a
                    href={whatsappOrder}
                    target="_blank"
                    className="mt-5 block rounded-2xl bg-[#e8f5d4] px-5 py-3 text-center text-sm font-black text-[#416b11] transition hover:bg-[#8f111b] hover:text-white"
                  >
                    Sipariş Sor
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="px-4 py-14 sm:px-8 lg:px-20">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-[#e1c79b] bg-[#fffaf0] p-5 shadow-2xl shadow-[#6b1f14]/10 sm:p-8 lg:p-10">
          <div className="mb-10 text-center">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-[#8f111b]">
              Menü
            </p>
            <h3 className="mt-3 text-4xl font-black text-[#2f1609] sm:text-5xl">
              Çiğköfteci Özcan Usta Menü
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold leading-6 text-[#5c3118]">
              Çiğ köfte, dürüm, porsiyon, paket ve içecek seçeneklerini sade ve
              mobil uyumlu kartlarla inceleyebilirsiniz.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-4">
            {menuGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-[2rem] border border-[#d7b98b] bg-[#f8f1df] p-5"
              >
                <h4 className="mb-4 text-xl font-black text-[#8f111b]">
                  {group.title}
                </h4>

                <div className="space-y-3">
                  {group.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-[#fffaf0] p-4 shadow-sm"
                    >
                      <span className="font-black text-[#2f1609]">{item}</span>
                      <span className="h-3 w-3 shrink-0 rounded-full bg-[#5f8f16]" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="iletisim"
        className="px-4 py-14 pb-28 sm:px-8 lg:px-20 lg:pb-16"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2.2rem] bg-gradient-to-br from-[#7c1018] via-[#9b111e] to-[#4f7f12] p-6 text-white shadow-2xl shadow-[#6b1f14]/20 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-[#e8f5d4]">
              İletişim & Konum
            </p>
            <h3 className="mt-3 text-4xl font-black">
              Çiğköfteci Özcan Usta’ya Ulaşın
            </h3>

            <div className="mt-8 space-y-5">
              <div className="rounded-2xl bg-white/15 p-5 backdrop-blur">
                <p className="text-sm font-bold text-[#e8f5d4]">
                  WhatsApp Sipariş
                </p>
                <a
                  href={whatsappOrder}
                  target="_blank"
                  className="mt-1 block text-2xl font-black"
                >
                  {displayWhatsapp}
                </a>
              </div>

              <div className="rounded-2xl bg-white/15 p-5 backdrop-blur">
                <p className="text-sm font-bold text-[#e8f5d4]">Telefon</p>
                <div className="mt-2 space-y-2">
                  <a
                    href={`tel:+${callPhone1}`}
                    className="block text-2xl font-black"
                  >
                    {displayCall1}
                  </a>
                  <a
                    href={`tel:+${callPhone2}`}
                    className="block text-2xl font-black"
                  >
                    {displayCall2}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl bg-white/15 p-5 backdrop-blur">
                <p className="text-sm font-bold text-[#e8f5d4]">
                  Çalışma Saatleri
                </p>

                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between border-b border-white/20 pb-2">
                    <span className="font-semibold">Hafta İçi</span>
                    <span className="font-black">10:00 - 22:00</span>
                  </div>

                  <div className="flex items-center justify-between border-b border-white/20 pb-2">
                    <span className="font-semibold">Cumartesi</span>
                    <span className="font-black">10:00 - 22:00</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-[#e8f5d4] px-4 py-3 text-[#345c0d] shadow-lg">
                    <span className="font-black">Pazar</span>
                    <span className="font-black">AÇIĞIZ • 10:00 - 22:00</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white/15 p-5 backdrop-blur">
                <p className="text-sm font-bold text-[#e8f5d4]">Adres</p>
                <p className="mt-1 text-lg font-bold leading-7">{address}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    address
                  )}`}
                  target="_blank"
                  className="rounded-2xl bg-[#fffaf0] px-5 py-4 text-center font-black text-[#8f111b] transition hover:scale-[1.02]"
                >
                  Konumu Aç
                </a>
                <a
                  href={whatsappOrder}
                  target="_blank"
                  className="rounded-2xl bg-[#23c55e] px-5 py-4 text-center font-black text-white transition hover:scale-[1.02]"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2.2rem] border border-[#e1c79b] bg-[#fffaf0] p-2 shadow-xl shadow-[#6b1f14]/10">
            <iframe
              title="Çiğköfteci Özcan Usta Konum"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                address
              )}&output=embed`}
              className="h-[430px] w-full rounded-[1.7rem] border-0 sm:h-[520px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#d7b98b] bg-[#fffaf0] px-5 py-8 text-center text-sm font-semibold text-[#5c3118]">
        © 2026 Çiğköfteci Özcan Usta. Tüm hakları saklıdır.
      </footer>

      <div className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 gap-2 bg-[#fffaf0]/95 p-3 shadow-2xl backdrop-blur lg:hidden">
        <a
          href={`tel:+${callPhone1}`}
          className="rounded-2xl bg-[#8f111b] py-4 text-center text-sm font-black text-white"
        >
          Ara
        </a>
        <a
          href={whatsappOrder}
          target="_blank"
          className="rounded-2xl bg-[#23c55e] py-4 text-center text-sm font-black text-white"
        >
          Sipariş Ver
        </a>
      </div>

      <a
        href={whatsappOrder}
        target="_blank"
        className="fixed bottom-5 right-5 z-50 hidden rounded-full bg-[#23c55e] px-5 py-4 text-sm font-black text-white shadow-2xl shadow-black/30 transition hover:scale-105 lg:block"
      >
        WhatsApp Sipariş
      </a>
    </main>
  );
}