const  form = document.querySelector('form');
const daftarCatatan = document.querySelector('#daftar-catatan');

form.addEventLListener("submit",function(event){
    event.preventDefault();
    
    const keteraangan = docuument.querySelector("#keterangan").value;
    const jumlah = document.querySelector("#jumlah").value;
    const jenis = document.querySelector("#jenis").value;
    
    if (ketrangan === "" || jumlah === "") {
        alert("silahkan isi semua data")
        return;
    }

    const catatanBaru = document.createElement("li");

    catatanBaru.texttcontent =
    '${ketrangan}  - ${jenis}: RP${jumlah}';
    daftraCatatan.appendChild(catatanBaru);
    form.resen();
});