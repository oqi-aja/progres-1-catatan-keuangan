const  form = document.querySelector('form');
const daftarCatatan = document.querySelector('#daftar-catatan');


const saldo = document.querySelector("#saldo");
const pemasukan = document.querySelector("#pemasukan");
const pengeluaran = document.querySelector("#pengeluaran");

let totalpemasukan = 0;
let totalpengeluaran = 0;









form.addEventListener("submit",function(event){
    event.preventDefault();
    
    const keteraangan = document.querySelector("#keterangan").value;
    const jumlah = document.querySelector("#jumlah").value;
    const jenis = document.querySelector("#jenis").value;
    
    if (keteraangan === "" || jumlah === "") {
        alert("isi keterangan dan jumlah dengan benar.")
        return;
    }

    const catatanBaru = document.createElement("li");

    catatanBaru.textContent =
    '${keteraangan}  - ${jenis}: RP${jumlah}';
    daftarCatatan.appendChild(catatanBaru);

    if (jenis === "pemasukan") {
        totalpemasukan += jumlah;
    } else {
        totalpengeluaran += jumlah;
    }
    const totalsaldo = totalpemasukan - totalpengeluaran;

    pemasukan.textContent = 'Rp${totalpemasukan}';
    pengeluaran.textContent = 'Rp${totalpengeluaran}';
    saldo.textContent = 'Rp${totalsaldo}';

    form.reset();
});