<script setup>
import { computed, ref } from 'vue'

const catatan = ref([])
const keterangan = ref('')
const jumlah = ref('')
const jenis = ref('pemasukan')

const pemasukan = computed(() =>
  catatan.value
    .filter((item) => item.jenis === 'pemasukan')
    .reduce((total, item) => total + item.jumlah, 0)
)

const pengeluaran = computed(() =>
  catatan.value
    .filter((item) => item.jenis === 'pengeluaran')
    .reduce((total, item) => total + item.jumlah, 0)
)

const saldo = computed(() => pemasukan.value - pengeluaran.value)

function formatRupiah(value) {
  return `Rp${value}`
}

function tambahCatatan() {
  const nilaiJumlah = Number(jumlah.value)

  if (
    keterangan.value.trim() === '' ||
    !Number.isFinite(nilaiJumlah) ||
    nilaiJumlah <= 0
  ) {
    alert('Isi keterangan dan jumlah dengan benar.')
    return
  }

  catatan.value.push({
    id: crypto.randomUUID(),
    keterangan: keterangan.value.trim(),
    jumlah: nilaiJumlah,
    jenis: jenis.value,
  })

  keterangan.value = ''
  jumlah.value = ''
  jenis.value = 'pemasukan'
}

function hapusCatatan(id) {
  catatan.value = catatan.value.filter((item) => item.id !== id)
}
</script>

<template>
  <h1>catatan keuangan</h1>

  <h1>ringkasan</h1>

  <p>
    saldo:
    <span id="saldo">{{ formatRupiah(saldo) }}</span>
  </p>

  <p>
    pemasukan:
    <span id="pemasukan">{{ formatRupiah(pemasukan) }}</span>
  </p>

  <p>
    pengeluaran:
    <span id="pengeluaran">{{ formatRupiah(pengeluaran) }}</span>
  </p>

  <h2>tambah catatan +</h2>

  <form @submit.prevent="tambahCatatan">
    <label for="keterangan">keterangan:</label>
    <br />

    <input
      id="keterangan"
      v-model="keterangan"
      type="text"
      placeholder="masukan keterangan"
    />

    <br /><br />

    <label for="jumlah">jumlah</label>
    <br />

    <input
      id="jumlah"
      v-model="jumlah"
      type="number"
      placeholder="masukan jumlah"
    />

    <br /><br />

    <label for="jenis">jenis:</label>
    <br />

    <select id="jenis" v-model="jenis">
      <option value="pemasukan">pemasukan</option>
      <option value="pengeluaran">pengeluaran</option>
    </select>

    <br /><br />

    <button type="submit">tambah</button>
  </form>

  <h2>daftar catatan</h2>

  <ul id="daftar-catatan">
    <li v-if="catatan.length === 0">
      Belum ada catatan
    </li>

    <li v-for="item in catatan" :key="item.id">
      {{ item.keterangan }} -
      {{ item.jenis }}:
      {{ formatRupiah(item.jumlah) }}

      <button type="button" @click="hapusCatatan(item.id)">
        Hapus
      </button>
    </li>
  </ul>
</template>
