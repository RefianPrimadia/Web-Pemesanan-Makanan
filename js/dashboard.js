// cek login
let userLogin = JSON.parse(localStorage.getItem("userLogin"))
if (!userLogin) window.location.href = "../login.html"

// Key Pesan Per Akun
let keyPesanan = "pesanan_" + userLogin.ponsel

// fungsi pesan
function pesan(nama, harga) {
    let meja = prompt("Masukkan nomor meja:")
    if (!meja) {
        alert("Nomor meja wajib diisi")
        return
    }

    let qty = prompt(`Pesanan: ${nama}\nHarga: Rp ${harga}\n\nMasukkan jumlah (qty):`)
    if (qty === null) return
    qty = parseInt(qty)

    if (isNaN(qty) || qty <= 0) {
        alert("Qty tidak valid")
        return
    }

    let total = qty * harga
    alert(`Pesanan Berhasil!\n\nMenu: ${nama}\nHarga: Rp ${harga}\nQty: ${qty}\nTotal: Rp ${total}`)

    let pesanan = JSON.parse(localStorage.getItem(keyPesanan)) || []
    pesanan.push({ nama, harga, qty, total, meja })
    localStorage.setItem(keyPesanan, JSON.stringify(pesanan))

    window.location.href = "pesanan.html"
}

// logout
function logout() {
    localStorage.removeItem("userLogin")
    alert("Anda berhasil logout")
    window.location.href = "login.html"
}