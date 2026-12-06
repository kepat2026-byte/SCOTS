/* =====================================
   DATA MENU SCOTS
===================================== */

const kategoriMenuSCOTS = [
    {
        nama: "Olahan Ayam",
        deskripsi: "Pilihan olahan ayam dengan cita rasa khas SCOTS.",
        menu: [
            "Ayam Suwir Pedas",
            "Rendang Ayam",
            "Ayam Serundeng",
            "Ayam Kecap",
            "Oseng Usus Ayam"
        ]
    },
    {
        nama: "Olahan Seafood",
        deskripsi: "Aneka olahan ikan dan seafood.",
        menu: [
            "Tongkol Lombok Ijo",
            "Tongkol Balado",
            "Oseng Kerang",
            "Kerang Lombok Ijo",
            "Cumi Lombok Ijo",
            "Cumi Balado",
            "Udang Lombok Ijo",
            "Udang Balado"
        ]
    },
    {
        nama: "Olahan Telur",
        deskripsi: "Berbagai pilihan menu berbahan telur.",
        menu: [
            "Telur Puyuh Balado",
            "Oseng Telur Jamur",
            "Kering Kentang Telur Dadar"
        ]
    },
    {
        nama: "Olahan Lainnya",
        deskripsi: "Pilihan menu lainnya untuk melengkapi hidanganmu.",
        menu: [
            "Sambal Goreng Ati Kentang",
            "Sosis Saus Tiram",
            "Nasi Goreng Telur"
        ]
    }
];


/* =====================================
   FOTO MENU SCOTS
   Semua foto berada di folder assets
===================================== */

const fotoMenu = {
    "Ayam Suwir Pedas": "assets/Ayam-Suwir-Pedas.jpg",
    "Rendang Ayam": "assets/Rendang-Ayam.jpg",
    "Ayam Serundeng": "assets/Ayam-Serundeng.jpg",
    "Ayam Kecap": "assets/Ayam-Kecap.jpg",
    "Oseng Usus Ayam": "assets/Oseng-Usus-Ayam.jpg",

    "Tongkol Lombok Ijo": "assets/Tongkol-Lombok-Ijo.jpg",
    "Tongkol Balado": "assets/Tongkol-Balado.jpg",
    "Oseng Kerang": "assets/Oseng-Kerang.jpg",
    "Kerang Lombok Ijo": "assets/Kerang-Lombok-Ijo.jpg",
    "Cumi Lombok Ijo": "assets/Cumi-Lombok-Ijo.jpg",
    "Cumi Balado": "assets/Cumi-Balado.jpg",
    "Udang Lombok Ijo": "assets/Udang-Lombok-Ijo.jpg",
    "Udang Balado": "assets/Udang-Balado.jpg",

    "Telur Puyuh Balado": "assets/Telur-Puyuh-Balado.jpg",
    "Oseng Telur Jamur": "assets/oseng telur jamur.jpg",
    "Kering Kentang Telur Dadar": "assets/Kering-Kentang-Telur-Dadar.jpg",

    "Sambal Goreng Ati Kentang": "assets/Sambal-Goreng-Ati-Kentang.jpg",
    "Sosis Saus Tiram": "assets/Sosis-Saus-Tiram.jpg",
    "Nasi Goreng Telur": "assets/Nasi-Goreng-Telur.jpg"
};


/* =====================================
   MEMBUAT KARTU MENU
===================================== */

function buatKartuMenu(nama) {
    const foto = fotoMenu[nama];

    return `
        <article class="menu-card">

            <div class="menu-photo">
                <img
                    src="${foto}"
                    alt="${nama}"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >
            </div>

            <div class="menu-card-info">
                <h3>${nama}</h3>
                <p class="menu-price">Rp5.000</p>
            </div>

        </article>
    `;
}


/* =====================================
   MENAMPILKAN SEMUA KATEGORI
===================================== */

function tampilkanKategoriMenu() {
    const tempatMenu = document.getElementById("allMenu");

    if (!tempatMenu) return;

    tempatMenu.innerHTML = kategoriMenuSCOTS.map(kategori => `
        <section class="menu-category">

            <div class="category-heading">
                <h2>${kategori.nama}</h2>
                <p>${kategori.deskripsi}</p>
            </div>

            <div class="menu-grid">
                ${kategori.menu.map(nama => buatKartuMenu(nama)).join("")}
            </div>

        </section>
    `).join("");
}


/* =====================================
   MENJALANKAN WEBSITE
===================================== */

document.addEventListener("DOMContentLoaded", function () {
    tampilkanKategoriMenu();
});
