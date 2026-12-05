const form = document.querySelector("form");
const daftarCatatan = document.querySelector("#daftar-catatan");

const saldo = document.querySelector("#saldo");
const pemasukan = document.querySelector("#pemasukan");
const pengeluaran = document.querySelector("#pengeluaran");

let catatan = [];

function tampilkanCatatan() {
  daftarCatatan.innerHTML = "";

  let totalPemasukan = 0;
  let totalPengeluaran = 0;

  if (catatan.length === 0) {
    daftarCatatan.innerHTML = "<li>Belum ada catatan</li>";
  }

  catatan.forEach(function(item, index) {
    const daftarItem = document.createElement("li");

    daftarItem.textContent =
      `${item.keterangan} - ${item.jenis}: Rp${item.jumlah} `;

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";

    tombolHapus.addEventListener("click", function() {
      catatan.splice(index, 1);
      tampilkanCatatan();
    });

    daftarItem.appendChild(tombolHapus);
    daftarCatatan.appendChild(daftarItem);

    if (item.jenis === "pemasukan") {
      totalPemasukan += item.jumlah;
    } else {
      totalPengeluaran += item.jumlah;
    }
  });

  const totalSaldo = totalPemasukan - totalPengeluaran;

  pemasukan.textContent = `Rp${totalPemasukan}`;
  pengeluaran.textContent = `Rp${totalPengeluaran}`;
  saldo.textContent = `Rp${totalSaldo}`;
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const keteranganInput = document.querySelector("#keterangan");
  const jumlahInput = document.querySelector("#jumlah");
  const jenisInput = document.querySelector("#jenis");

  const keterangan = keteranganInput.value.trim();
  const jumlah = Number(jumlahInput.value);
  const jenis = jenisInput.value;

  if (keterangan === "" || jumlah <= 0) {
    alert("Isi keterangan dan jumlah dengan benar.");
    return;
  }

  catatan.push({
    keterangan: keterangan,
    jumlah: jumlah,
    jenis: jenis
  });

  form.reset();
  tampilkanCatatan();
});

tampilkanCatatan();
