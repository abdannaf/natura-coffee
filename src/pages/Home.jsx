import React from 'react'
import {
    ArrowRight,
    BadgePercent,
    Check,
    Coffee,
    Heart,
    MapPin,
    MessageCircle,
    Palette,
    Star,
    Tags,
    Utensils,
} from 'lucide-react'

function Home() {
    const menus = [
        {
            image: "/espresso.jpg",
            name: "Espresso",
            description: "Shot pekat dengan crema tebal untuk pelanggan yang suka rasa bold.",
            badge: "Favorit",
        },
        {
            image: "/cappuccino.jpg",
            name: "Cappuccino",
            description: "Espresso, steamed milk, dan foam lembut dengan rasa seimbang.",
            badge: "Best seller",
        },
        {
            image: "/latte.jpg",
            name: "Latte",
            description: "Kopi susu creamy yang mudah dipasangkan dengan promo harian.",
            badge: "Promo",
        }
    ]

    const galleryImages = [
        "/gallery1.jpg",
        "/gallery2.jpg",
        "/latte.jpg",
        "/cappuccino.jpg",
        "/espresso.jpg",
        "/coffee.jpg",
    ]

    const packageFeatures = [
        { icon: Utensils, text: "Menu digital hingga 70 item" },
        { icon: Tags, text: "Kategori, item favorit, dan promo" },
        { icon: Palette, text: "Desain sesuai branding tempat makan" },
        { icon: MessageCircle, text: "Tombol order WhatsApp dan lokasi Google Maps" },
    ]

    const menuStats = [
        { value: "70", label: "item menu" },
        { value: "6", label: "kategori siap pakai" },
        { value: "2", label: "CTA utama" },
    ]

    return (
    <div className="bg-[#f8f4ee] text-[#241c18]">
        <section className="min-h-screen w-full" id="home">
        <div className='min-h-screen w-full relative bg-[linear-gradient(rgba(22,14,10,0.22),rgba(22,14,10,0.72)),url("/bgcoffee.jpg")] bg-cover bg-center flex items-center'>
            <div className="max-w-6xl mx-auto px-6 pt-28 pb-14 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
                <div className="text-white flex flex-col gap-6">
                    <span className="w-fit rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur-md">
                        Menu digital siap pakai untuk cafe & resto kecil
                    </span>
                    <div className="flex flex-col gap-4">
                        <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
                            NaturaCoffee tampil lebih rapi, cepat, dan profesional.
                        </h1>
                        <p className="max-w-2xl text-base sm:text-lg leading-8 text-white/86">
                            Pengunjung bisa melihat menu, menemukan promo, langsung order via WhatsApp, dan membuka lokasi tanpa bingung.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href="#paket" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#f6d47b] px-5 py-3 font-semibold text-[#261b11] transition-all duration-300 hover:bg-[#efc75f]">
                            Lihat Paket
                            <ArrowRight size={18} />
                        </a>
                        <a href="https://wa.me/6281234567890?text=Halo%20NaturaCoffee,%20saya%20ingin%20tanya%20menu" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/12 px-5 py-3 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20">
                            <MessageCircle size={18} />
                            Order WhatsApp
                        </a>
                    </div>
                </div>

                <div className="rounded-xl border border-white/25 bg-white/90 p-5 shadow-2xl backdrop-blur-md">
                    <div className="flex items-start justify-between gap-4 border-b border-[#e8ddd0] pb-4">
                        <div>
                            <p className="text-sm font-semibold text-[#8a4b2a]">Preview menu digital</p>
                            <h2 className="text-2xl font-semibold">NaturaCoffee</h2>
                        </div>
                        <span className="rounded-full bg-[#1f7a4d] px-3 py-1 text-xs font-semibold text-white">Open</span>
                    </div>
                    <div className="mt-5 grid grid-cols-3 gap-2">
                        {["Coffee", "Non Coffee", "Promo"].map((category) => (
                            <button key={category} className="rounded-lg bg-[#efe7dc] px-3 py-2 text-sm font-medium text-[#4d3528]">
                                {category}
                            </button>
                        ))}
                    </div>
                    <div className="mt-5 flex flex-col gap-3">
                        {menus.map((menu) => (
                            <div key={menu.name} className="flex gap-3 rounded-lg border border-[#eadfce] bg-white p-3">
                                <img src={menu.image} alt={menu.name} className="h-20 w-20 rounded-lg object-cover" />
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="font-semibold">{menu.name}</h3>
                                        <Heart size={17} className="text-[#b94b35]" />
                                    </div>
                                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-[#6b5a4f]">{menu.description}</p>
                                    <span className="mt-2 inline-flex rounded-full bg-[#f9ead2] px-3 py-1 text-xs font-semibold text-[#875224]">{menu.badge}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
        </section>

        <section className="py-20 bg-[#fffaf3]" id="about">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[0.95fr_1.05fr] gap-10 items-center">
                <div className="overflow-hidden rounded-xl shadow-lg">
                    <img src="/coffee.jpg" alt="Coffee served at NaturaCoffee" className="h-full w-full object-cover"/>
                </div>
                <div className="flex flex-col gap-5">
                    <span className="w-fit rounded-full bg-[#eadfcc] px-4 py-2 text-sm font-semibold text-[#7d4b2a]">Tentang NaturaCoffee</span>
                    <h2 className="text-3xl font-semibold leading-tight">Pengalaman cafe kecil yang terasa matang dari layar pertama.</h2>
                    <p className="leading-8 text-[#655348]">
                        Di NaturaCoffee, setiap menu dibuat mudah ditemukan: kategori jelas, foto menggugah, item favorit ditandai, dan promo punya tempat sendiri. Website ini dirancang agar calon pelanggan cepat percaya sebelum datang atau memesan.
                    </p>
                    <div className="grid sm:grid-cols-3 gap-3">
                        {menuStats.map((stat) => (
                            <div key={stat.label} className="rounded-lg border border-[#e7dac6] bg-white p-4">
                                <p className="text-2xl font-semibold text-[#8a4b2a]">{stat.value}</p>
                                <p className="text-sm text-[#746255]">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        <section className="py-20 bg-[#f8f4ee]" id="menu">
            <div className="mb-10 max-w-6xl mx-auto px-6 flex flex-col gap-4">
                <span className="mx-auto rounded-full bg-[#eadfcc] px-4 py-2 text-sm font-semibold text-[#7d4b2a]">Menu unggulan</span>
                <h2 className="text-center text-3xl font-semibold">Signature Drinks</h2>
                <p className="mx-auto max-w-2xl text-center leading-8 text-[#655348]">Tampilan kartu menu dibuat bersih, mudah discan, dan siap dikembangkan hingga puluhan item tanpa terasa penuh.</p>
            </div>
            
            <div className="grid md:grid-cols-3 max-w-6xl mx-auto px-6 gap-6 items-stretch">
                {menus.map((menu) => (
                    <div key={menu.name} className="group overflow-hidden rounded-xl border border-[#e7dac6] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                        <div className="relative">
                            <img src={menu.image} alt={menu.name} className="h-64 w-full object-cover transition-all duration-300 group-hover:scale-105"/>
                            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#8a4b2a] backdrop-blur-md">{menu.badge}</span>
                        </div>
                        <div className="p-5">
                            <div className="flex items-center justify-between gap-3">
                                <h3 className="text-xl font-semibold">{menu.name}</h3>
                                <Star size={18} className="fill-[#f0bf45] text-[#f0bf45]" />
                            </div>
                            <p className="mt-3 leading-7 text-[#655348]">{menu.description}</p>
                            <a href="#paket" className="mt-5 inline-flex items-center gap-2 font-semibold text-[#8a4b2a] transition-all duration-300 hover:text-[#4b2e2b]">
                                Lihat sistem menu
                                <ArrowRight size={17} />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        <section className="py-20 bg-[#2e211b] text-white" id="paket">
            <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-center">
                <div className="flex flex-col gap-5">
                    <span className="w-fit rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[#f6d47b]">Paket paling pas</span>
                    <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">Untuk cafe/resto kecil yang ingin terlihat lebih profesional.</h2>
                    <p className="leading-8 text-white/72">
                        Paket ini fokus ke hal yang paling terasa oleh pelanggan: menu mudah dibaca, brand terlihat konsisten, promo gampang ditemukan, dan tombol order tidak membuat pelanggan berpikir dua kali.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href="https://wa.me/6281234567890?text=Halo%20NaturaCoffee,%20saya%20tertarik%20dengan%20paket%20menu%20digital" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#f6d47b] px-5 py-3 font-semibold text-[#261b11] transition-all duration-300 hover:bg-[#efc75f]">
                            <MessageCircle size={18} />
                            Konsultasi Paket
                        </a>
                        <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-white/10">
                            <MapPin size={18} />
                            Cek Lokasi
                        </a>
                    </div>
                </div>

                <div className="rounded-xl bg-[#fffaf3] p-5 sm:p-6 text-[#241c18] shadow-2xl">
                    <div className="flex flex-col gap-1 border-b border-[#e8ddd0] pb-5">
                        <div className="flex items-center gap-2 text-[#8a4b2a]">
                            <BadgePercent size={20} />
                            <p className="text-sm font-semibold">Starter Pro Menu</p>
                        </div>
                        <h3 className="text-2xl font-semibold">Website menu digital + order cepat</h3>
                    </div>
                    <div className="mt-5 grid gap-3">
                        {packageFeatures.map((feature) => {
                            const Icon = feature.icon
                            return (
                                <div key={feature.text} className="flex items-start gap-3 rounded-lg border border-[#eadfce] bg-white p-4">
                                    <div className="mt-0.5 rounded-lg bg-[#f9ead2] p-2 text-[#8a4b2a]">
                                        <Icon size={19} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <Check size={18} className="text-[#1f7a4d]" />
                                            <p className="font-semibold">{feature.text}</p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <div className="mt-5 rounded-lg bg-[#f0e4d4] p-4">
                        <p className="text-sm leading-6 text-[#5b483b]">
                            Cocok untuk bisnis yang butuh tampilan rapi tanpa sistem kompleks: cukup menu, promo, kontak, dan arah lokasi yang langsung bekerja.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section className="py-20 bg-[#fffaf3]" id="gallery">
            <div>
                <div className="mb-10 max-w-6xl mx-auto px-6 flex flex-col gap-4">
                    <span className="mx-auto rounded-full bg-[#eadfcc] px-4 py-2 text-sm font-semibold text-[#7d4b2a]">Gallery</span>
                    <h2 className="text-center font-semibold text-3xl">Suasana & Produk</h2>
                    <p className="mx-auto max-w-2xl text-center leading-8 text-[#655348]">Foto dibuat dominan agar pengunjung langsung menangkap karakter tempat dan menu.</p>
                </div>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 max-w-6xl mx-auto px-6 gap-5 items-center">
                    {galleryImages.map((image) => (
                        <div key={image} className="overflow-hidden rounded-xl shadow-sm">
                            <img src={image} alt="NaturaCoffee gallery" className="w-full aspect-square object-cover transition-all duration-300 hover:scale-105"/>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        <section className="py-20 bg-[#f8f4ee]" id="contact">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="mb-10">
                    <span className="mx-auto block w-fit rounded-full bg-[#eadfcc] px-4 py-2 text-sm font-semibold text-[#7d4b2a]">Kontak</span>
                    <h2 className="mt-4 text-center text-3xl font-semibold">Order dan kunjungi kami</h2>
                    <p className="text-center text-[#655348] mt-3">Pilih jalur tercepat untuk pelanggan: chat WhatsApp atau buka Google Maps.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#e7dac6] bg-white p-6 shadow-sm">
                        <div>
                            <div className="flex items-center gap-3 text-[#8a4b2a]">
                                <Coffee size={22} />
                                <h3 className="text-2xl font-semibold text-[#241c18]">NaturaCoffee</h3>
                            </div>
                            <p className="mt-4 leading-8 text-[#655348]">
                                Siap menerima order minuman favorit, reservasi kecil, atau pertanyaan promo harian.
                            </p>
                        </div>
                        <div className="grid gap-3">
                            <a href="https://wa.me/6281234567890?text=Halo%20NaturaCoffee,%20saya%20ingin%20order" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1f7a4d] px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#17633d]">
                                <MessageCircle size={18} />
                                Order via WhatsApp
                            </a>
                            <a href="https://www.google.com/maps/search/?api=1&query=Coffee%20Shop%20Jakarta" className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#d8c9b7] px-5 py-3 font-semibold text-[#4b2e2b] transition-all duration-300 hover:bg-[#f0e4d4]">
                                <MapPin size={18} />
                                Buka Google Maps
                            </a>
                        </div>
                    </div>

                    <div className="w-full">
                        <iframe
                            title="NaturaCoffee location map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126763.40396249277!2d106.68943188949607!3d-6.229386699999992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1d0e9a7f4f7%3A0x2c2a2291a07698d2!2sCoffee%20Shop!5e0!3m2!1sen!2sid!4v1693409136843!5m2!1sen!2sid"
                            className="w-full aspect-[4/3] rounded-xl shadow-sm"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    </div>
    
  )
}

export default Home;
