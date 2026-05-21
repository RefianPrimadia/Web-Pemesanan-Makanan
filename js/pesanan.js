// cek login
let userLogin = JSON.parse(localStorage.getItem("userLogin"))
if (!userLogin) window.location.href = "login.html"

// Key per Akun
let keyPesanan = "pesanan_" + userLogin.ponsel
let keyCheckout = "checkout_" + userLogin.ponsel

let data = JSON.parse(localStorage.getItem(keyPesanan)) || []
let tbody = document.getElementById("tabelPesanan")

function render() {
    tbody.innerHTML = ""
    let totalSemua = 0

    data.forEach((item, index) => {
        totalSemua += item.total
        tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>Rp ${item.harga}</td>
            <td>${item.qty}</td>
            <td>Rp ${item.total}</td>
            <td><button onclick="hapus(${index})">Delete</button></td>
        </tr>`
    })

    tbody.innerHTML += `
    <tr>
        <td colspan="4"><b>Grand Total</b></td>
        <td colspan="2"><b>Rp ${totalSemua}</b></td>
    </tr>`
}

function hapus(index) {
    if (!confirm("Are you sure you want to delete this item?")) return
    data.splice(index, 1)
    localStorage.setItem(keyPesanan, JSON.stringify(data))
    render()
}

function selesaikan() {
    if (data.length === 0) {
        alert("No orders yet")
        return
    }

    // Ambil nomor meja dari pesanan pertama (sudah diisi saat pesan)
    let meja = data[0].meja || prompt("Enter table number:")
    if (!meja) {
        alert("Table number is mandatory")
        return
    }

    localStorage.setItem(keyCheckout, JSON.stringify({
        meja: meja,
        pesanan: data,
        user: userLogin.nama
    }))

    window.location.href = "pembayaran.html"
}

render()

function logout() {
    localStorage.removeItem("userLogin")
    alert("Anda berhasil logout")
    window.location.href = "login.html"
}