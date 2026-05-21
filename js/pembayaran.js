// cek login
let userLogin = JSON.parse(localStorage.getItem("userLogin"))
if (!userLogin) window.location.href = "login.html"

// key per Akun
let keyCheckout = "checkout_" + userLogin.ponsel
let keyPesanan  = "pesanan_"  + userLogin.ponsel

// ambil data checkout per akun
let checkout = JSON.parse(localStorage.getItem(keyCheckout))
if (!checkout) {
    alert("Data tidak ditemukan")
    window.location.href = "dashboard.html"
}

// tampilkan info pelanggan
document.getElementById("infoUser").innerHTML =
    userLogin.nama + " (" + userLogin.ponsel + ")"

document.getElementById("infoMeja").innerHTML =
    "Meja " + checkout.meja

// tampilkan daftar pesanan
let tbody = document.getElementById("listPesanan")
let total = 0

checkout.pesanan.forEach(item => {
    total += item.total
    tbody.innerHTML += `
    <tr>
        <td>${item.nama}</td>
        <td>${item.qty}</td>
        <td>Rp ${item.total.toLocaleString('id-ID')}</td>
    </tr>`
})

document.getElementById("totalAkhir").innerHTML =
    "Rp " + total.toLocaleString('id-ID')

// konfirmasi bayar
function konfirmasiBayar() {
    let konfirmasi = confirm(
        "Konfirmasi pembayaran sebesar Rp " + total.toLocaleString('id-ID') + "?\n\nPesanan akan diselesaikan."
    )
    if (!konfirmasi) return

    // hapus data pesanan & checkout setelah bayar
    localStorage.removeItem(keyCheckout)
    localStorage.removeItem(keyPesanan)

    alert("✓ Pembayaran berhasil! Terima kasih telah memesan di Kedai Nyonya Rumah.")
    window.location.href = "dashboard.html"
}

// logout
function logout() {
    localStorage.removeItem("userLogin")
    alert("Anda berhasil logout")
    window.location.href = "login.html"
}