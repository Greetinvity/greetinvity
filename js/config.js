/* ==========================================================================
   CONFIG.JS - CUTE, WARM & BOUNCY BIRTHDAY FOR BESTIE
   Tema Warna: Pastel Blue (#9EC5DE), Misty Rose (#FFE4E1), Rose Blush (#F4CAD3)
   ========================================================================== */

const BESTIE_CONFIG = {
    // 1. Identitas Sahabat Tercinta
    recipient: {
        name: "Indah Bodol",
        nickname: "Ndol",
        age: 24,
        zodiac: "Scorpio ♏",
        birthDate: "13 November"
    },

    // 2. Identitas Pengirim (Sahabat Sejati)
    sender: {
        name: "Nuyy",
        nickname: "Nuyy (Sahabat Gibahmu)",
        whatsapp: "6285783999031", // Ganti nomor WhatsApp diawali 62
        friendshipDuration: ")"
    },

    // 3. Bab 1: Kotak Kado Berbalut Pita Gemes
    slide1: {
        badge: "🌸 KHUSUS UNTUK INDAH MANUSIA RANDOM 🎁",
        title: "Ada Paket Kado Spesial Buatmu!",
        subtitle: "Tarik atau ketuk pita kado gemes di bawah ini untuk membuka kejutan di dalamnya:",
        tapHint: "✨ Ketuk pita kado ini buat buka! ✨"
    },

    // 4. Bab 2: Sambutan Ulang Tahun Gemes
    slide2: {
        badge: "✨ HAPPY BIRTHDAY TO YOU !! ✨",
        title: "Aaaaa Selamat Ulang Tahun Indah Bodol!",
        subtitle: "Hari ini giliran manusia paling asik, paling random, dan paling baik ini yang jadi pusat perhatian. Selamat bertambah usia!",
        quote: "“Dunia boleh seramai dan sesibuk ini, tapi sahabat sepertimu cuma ada satu. Makasih udah selalu jadi bagian paling indah di hari-hariku!” 💖🌸"
    },

    // 5. Bab 3: 5 Alasan Kenapa Aku Bersyukur Banget Punya Kamu
    slide3: {
        badge: "BAB 3 DARI 8 • BERSYUKUR PUNYA KAMU 💖",
        title: "5 Hal Random yang Bikin Aku Sayang Banget Sama Kamu",
        subtitle: "Ketuk setiap catatan pastel di bawah ini yaa:",
        notes: [
            {
                icon: "✨",
                title: "Senyum Manismu yang Nularin Bahagia",
                desc: "Secapek apa pun duniaku, ngobrol atau ngeliat tawamu selalu sukses bikin suasana langsung ceria lagi!"
            },
            {
                icon: "🫂",
                title: "Telinga Terbaik Saat Aku Butuh Curhat",
                desc: "Makasih udah gak pernah menghakimi kekuranganku. Kamu selalu dengerin curhatanku dari yang penting sampai yang gak jelas sekalipun!"
            },
            {
                icon: "🍕",
                title: "Partner Kuliner & Ghibah Nomor Satu",
                desc: "Cuma sama kamu makan seblak pedas tengah malam atau jalan-jalan tanpa rencana bisa seseru ini!"
            },
            {
                icon: "🌷",
                title: "Sosok Tangguh yang Selalu Keren",
                desc: "Aku bangga banget liat caramu melewati hari-hari berat. Kamu jauh lebih kuat dan lebih hebat dari yang kamu kira!"
            },
            {
                icon: "👑",
                title: "Anugerah Terbaik yang Pernah Ada",
                desc: "Punya kamu di hidupku adalah salah satu hal yang paling aku syukuri sampai kapan pun. Sayang banget sama kamu, Bestie!"
            }
        ]
    },

    // 6. Bab 4: Korean Bento Cake & Tiup Lilin
    slide4: {
        badge: "BAB 4 DARI 8 • RITUAL TIUP LILIN 🎂🕯️",
        title: "Make a Wish Bareng Aku!",
        subtitle: "Pejamkan mata, bayangkan impian terbesarmu di usia 24 ini, lalu tiup lilinnya:",
        wishSuccessText: "✨ Lilin Padam! Semoga semua impian, doa, dan harapan indahmu diijabah satu per satu oleh Tuhan. Aamiin paling kencang! 🕊️🌸💙"
    },

    // 7. Bab 5:Galeri pribadimu (6 Foto Polaroid)
    slide5: {
        badge: "BAB 5 DARI 8 • JEMURAN MEMORI KITA 📸🧺",
        title: "Momen Manis di Tali Kenangan",
        subtitle: "Ketuk foto polaroid mana saja untuk melihat potret cantikmu:",
        polaroids: [
            {
                id: 1,
                img: "assets/photos/polaroid1.jpg",
                fallback: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80",
                date: " ",
                caption: "Pose gimana pun tetep cantik kan gue",
                story: " "
            },
            {
                id: 2,
                img: "assets/photos/polaroid2.jpg",
                fallback: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80",
                date: ">Nongki duls di Kafe ☕",
                caption: "Nongki Sampai Kafe Tutup ☕",
                story: "Ngobrolin cita-cita, cinta, dan kehidupan sampai lupa waktu berjam-jam."
            },
            {
                id: 3,
                img: "assets/photos/polaroid3.jpg",
                fallback: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
                date: "Cakep banget make up nya, sayang ga di abadiin wkwk",
                caption: "Edisi Make Up",
                story: "Make up berjam-jam ga sia-sia sih hasil secakep  inii luvvv"
            },
            {
                id: 4,
                img: "assets/photos/polaroid4.jpg",
                fallback: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80",
                date: "Wlee pokoknya gue cakep 😆",
                caption: "Pose Tanpa Jaim 😆",
                story: "Udahla pokoknya semua pose gue tetep cantikk"
            },
            {
                id: 5,
                img: "assets/photos/polaroid5.jpg",
                fallback: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
                date: "Nongki part xxx 🤪",
                caption: "Hidup nongki 🤪",
                story: "Ada waktu ya nongki ga sih, refreshing. Ga, sih. Pengen ketemu temen ajaa hihi. Btw cakep banget semuanya dari atas sampe bawahh cetazzz"
            },
            {
                id: 6,
                img: "assets/photos/polaroid6.jpg",
                fallback: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
                date: "Sekian i love my self so much! 👑",
                caption: "I love my self more than anything! 👑",
                story: "Tidak perlu terburu-buru, tidak perlu membandingkan diri. Cukup menjadi versi terbaik dari diri sendiri. I love my self♡"
            }
        ]
    },

    // 8. Bab 6: Mesin Doa & Kapsul Harapan (Wish Machine)
    slide6: {
        badge: "BAB 6 DARI 8 • MESIN DOA SAHABAT 🎰✨",
        title: "Tarik Kapsul Harapanmu!",
        subtitle: "Tarik tuas mesin kapsul di bawah untuk mengeluarkan doa keberuntungan untuk usiamu yang baru:",
        wishes: [
            {
                tag: "KAPSUL 01 • KESEHATAN & KEDAMAIAN 🌸",
                title: "Dikelilingi Ketenangan Jiwa",
                desc: "Semoga hatimu selalu tenang, dijauhkan dari overthinking malam hari, dan selalu diberi kesehatan yang melimpah."
            },
            {
                tag: "KAPSUL 02 • KARIER & IMPIAN 🌟",
                title: "Pintu Rezeki & Karier Gemilang",
                desc: "Semoga segala ikhtiar dan usahamu berbuah manis, impianmu tercapai, dan rezekimu mengalir deras tanpa henti!"
            },
            {
                tag: "KAPSUL 03 • CINTA & KEBAHAGIAAN 💖",
                title: "Selalu Merasa Dicintai",
                desc: "Semoga kamu selalu dikelilingi orang-orang yang tulus menyayangimu dan menghargai keberadaanmu apa adanya."
            }        ]
    },

    // 9. Bab 7: Sebuket Bunga Cinta Abadi
    slide7: {
        badge: "BAB 7 DARI 8 • BUKET BUNGA ABADI 💐✨",
        title: "Kutitipkan Bunga Ini Untukmu",
        subtitle: "Ketuk bunga di bawah ini untuk merangkainya menjadi buket cantik:",
        flowers: [
            { id: "hydrangea", name: "Blue Hydrangea", emoji: "💠", meaning: "Ketulusan" },
            { id: "mistyrose", name: "Misty Rose", emoji: "🌸", meaning: "Kasih Sayang" },
            { id: "cotton", name: "Fluffy Cotton", emoji: "☁️", meaning: "Kehangatan" },
            { id: "peony", name: "Pink Peony", emoji: "🌺", meaning: "Kemakmuran" },
            { id: "lavender", name: "Lavender", emoji: "🪻", meaning: "Ketenangan" }
        ],
        wrappedMessage: "🎉 Buket Abadi Berhasil Dirakit! Bunga ini melambangkan kasih sayang dan doa tulus yang gak akan pernah layu untukmu sepanjang masa."
    },

    // 10. Bab 8: Surat Terpanjang Dari Hati & Balasan WhatsApp
    slide8: {
        badge: "BAB 8 DARI 8 • DARI SUDUT TERDALAM HATIKU 💌🕊️",
        title: "Sepucuk Surat Buat Sahabat Terbaikku",
        subtitle: "Baca pelan-pelan yaa, jangan nangis dulu:",
        letterLines: [
            "Happy 24th birthday, Ndol! 🥳❤️,",
            "Selamat memasuki usia 24 tahun. Semoga di usia yang baru ini, kariermu semakin berkembang, segala usaha dan kerja kerasmu mulai membuahkan hasil, rezekimu semakin lancar, dan setiap langkah yang kamu ambil selalu dipertemukan dengan kesempatan baik.",
            "Semoga segala hal baik selalu menyertai setiap langkahmu. Semoga hubunganmu, kariermu, dan semua impian yang sedang kamu perjuangkan diberikan kelancaran dan kebahagiaan. Semoga selalu dikelilingi cinta, dukungan, dan orang-orang yang tulus menyayangimu. You deserve all the happiness in the world! ❤️",
            "Di hari spesialmu ini, doaku sederhana: semoga semesta selalu memperlakukanmu dengan lembut. Semoga bahagiamu selalu penuh, langkahmu selalu dimudahkan, dan air matamu hanya menetes karena rasa haru bahagia.",
            "Tetap jadi dirimu yang ceria, baik, dan menyenangkan. Jangan lupa menikmati hidup di tengah sibuknya mengejar mimpi. Semoga lebih banyak hal baik datang, lebih banyak alasan untuk tertawa, dan lebih banyak keinginan yang berhasil terwujud. So proud of you! Happy birthday! 💗 ❤️🌸💙"
        ],
        whatsappMessage: "Halo Clarissa sayang! Makasih banyaaak yaa buat website ucapan ultah yang super gemes dan menyentuh ini! Aku beneran terharu banget bacanya, love you so much bestie! 🥹💖🌸"
    }
};

// URL Query Param Parser (?nama=...&umur=...&pengirim=...&wa=...)
(function parseBestieUrlParams() {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('nama')) {
            BESTIE_CONFIG.recipient.name = decodeURIComponent(urlParams.get('nama'));
            BESTIE_CONFIG.recipient.nickname = BESTIE_CONFIG.recipient.name;
        }
        if (urlParams.has('umur')) {
            BESTIE_CONFIG.recipient.age = parseInt(urlParams.get('umur'), 10) || BESTIE_CONFIG.recipient.age;
        }
        if (urlParams.has('pengirim')) {
            BESTIE_CONFIG.sender.name = decodeURIComponent(urlParams.get('pengirim'));
            BESTIE_CONFIG.sender.nickname = BESTIE_CONFIG.sender.name;
        }
        if (urlParams.has('wa')) {
            BESTIE_CONFIG.sender.whatsapp = decodeURIComponent(urlParams.get('wa')).replace(/\D/g, '');
        }
    } catch (e) {
        console.warn("URL Param parser warning:", e);
    }
})();

window.BESTIE_CONFIG = BESTIE_CONFIG;
