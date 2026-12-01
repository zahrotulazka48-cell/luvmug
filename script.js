
const nomorWhatsApp = "6285716234493";

const produk = [
    {
        nama: "Blushie Tumbler",
        harga: 45000,
        gambar: "images/blushie.jpg",
        deskripsi: "Soft pink, lovely vibes ♡"
    },
    {
        nama: "Milky Cloud",
        harga: 50000,
       gambar: "images/milky.jpg",
        deskripsi: "Sweet and simple everyday mug"
    },
    {
        nama: "Matcha Mood",
        harga: 55000,
        gambar: "images/matcha.jpg",
        deskripsi: "Fresh green for your daily mood"
    },
    {
        nama: "Caramel Kiss",
        harga: 48000,
        gambar: "images/caramel.jpg",
        deskripsi: "Warm color, warm feeling ♡"
    },
    {
        nama: "Berry Pop",
        harga: 52000,
       gambar: "images/berry.jpg",
        deskripsi: "Cute tumbler for happy days"
    },
    {
        nama: "Creamy Latte",
        harga: 60000,
        gambar: "images/cream.jpg",
        deskripsi: "Your favorite daily companion"
    }
];

function tampilkanProduk() {
    const daftar = document.getElementById("daftarProduk");

    daftar.innerHTML = produk.map((item, index) => `
        <div class="product-card">
            <div class="product-image">
                <img src="${item.gambar}" alt="${item.nama}"
                     onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=\\'placeholder\\'>☕</span>';">
            </div>
            <h3>${item.nama}</h3>
            <p>${item.deskripsi}</p>
            <p class="price">Rp${item.harga.toLocaleString("id-ID")}</p>
            <button onclick="pesanProduk(${index})">
                Order Now ♡
            </button>
        </div>
    `).join("");
}

let keranjang = [];

function pesanProduk(index) {
    const item = produk[index];

    const ada = keranjang.find(p => p.nama === item.nama);

    if (ada) {
        ada.jumlah++;
    } else {
        keranjang.push({
            ...item,
            jumlah: 1
        });
    }

    tampilkanKeranjang();
    bukaKeranjang();
}

tampilkanProduk();

function bukaKeranjang() {
    document.getElementById("cartPanel").classList.add("active");
    document.getElementById("cartOverlay").classList.add("active");
}

function tutupKeranjang() {
    document.getElementById("cartPanel").classList.remove("active");
    document.getElementById("cartOverlay").classList.remove("active");
}

function tampilkanKeranjang() {
    const daftar = document.getElementById("cartItems");
    const jumlah = document.getElementById("cartCount");
    const totalElement = document.getElementById("cartTotal");

    let totalJumlah = 0;
    let totalHarga = 0;

    keranjang.forEach(item => {
        totalJumlah += item.jumlah;
        totalHarga += item.harga * item.jumlah;
    });

    jumlah.textContent = totalJumlah;
    totalElement.textContent = "Rp" + totalHarga.toLocaleString("id-ID");

    if (keranjang.length === 0) {
        daftar.innerHTML = `<p class="empty-cart">Your cart is waiting for love ♡</p>`;
        return;
    }

    daftar.innerHTML = keranjang.map((item, index) => `
        <div class="cart-item">
            <img src="${item.gambar}" alt="${item.nama}">
            <div class="cart-item-info">
                <h3>${item.nama}</h3>
                <p>Rp${item.harga.toLocaleString("id-ID")}</p>
                <div class="quantity-control">
                    <button onclick="ubahJumlah(${index}, -1)">−</button>
                    <span>${item.jumlah}</span>
                    <button onclick="ubahJumlah(${index}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="hapusProduk(${index})">✕</button>
        </div>
    `).join("");
}

function ubahJumlah(index, perubahan) {
    keranjang[index].jumlah += perubahan;

    if (keranjang[index].jumlah <= 0) {
        keranjang.splice(index, 1);
    }

    tampilkanKeranjang();
}

function hapusProduk(index) {
    keranjang.splice(index, 1);
    tampilkanKeranjang();
}


function checkoutCart() {
    if (keranjang.length === 0) {
        alert("Keranjang kamu masih kosong ♡");
        return;
    }

    const nama = document.getElementById("namaPembeli").value.trim();
    const hp = document.getElementById("hpPembeli").value.trim();
    const alamat = document.getElementById("alamatPembeli").value.trim();
    const catatan = document.getElementById("catatanPembeli").value.trim();

    if (!nama || !hp || !alamat) {
        alert("Lengkapi data pembeli dulu ya ♡");
        return;
    }

    let pesan = `🌷 *PESANAN BARU - LUVMUG* 🌷\n\n`;
    pesan += `*DATA PEMBELI*\n`;
    pesan += `Nama: ${nama}\n`;
    pesan += `WhatsApp: ${hp}\n`;
    pesan += `Alamat: ${alamat}\n`;
    pesan += `Catatan: ${catatan || "-"}\n\n`;

    pesan += `*DETAIL PESANAN*\n`;

    let total = 0;

    keranjang.forEach((item, index) => {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        pesan += `${index + 1}. ${item.nama}\n`;
        pesan += `Jumlah: ${item.jumlah}\n`;
        pesan += `Harga: Rp${subtotal.toLocaleString("id-ID")}\n\n`;
    });

    pesan += `TOTAL: Rp${total.toLocaleString("id-ID")}\n\n`;
    pesan += `Terima kasih ♡`;

    const link = `https://wa.me/6285716234493?text=${encodeURIComponent(pesan)}`;

    window.open(link, "_blank");
}