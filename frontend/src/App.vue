<script setup>
import { computed, ref } from 'vue'

const transactions = ref([])
const description = ref('')
const amount = ref('')
const type = ref('income')

const income = computed(() =>
  transactions.value
    .filter((item) => item.type === 'income')
    .reduce((total, item) => total + item.amount, 0)
)

const expense = computed(() =>
  transactions.value
    .filter((item) => item.type === 'expense')
    .reduce((total, item) => total + item.amount, 0)
)

const balance = computed(() => income.value - expense.value)

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}

function addTransaction() {
  const value = Number(amount.value)

  if (!description.value.trim() || !Number.isFinite(value) || value <= 0) {
    return
  }

  transactions.value.unshift({
    id: crypto.randomUUID(),
    description: description.value.trim(),
    amount: value,
    type: type.value,
  })

  description.value = ''
  amount.value = ''
  type.value = 'income'
}

function removeTransaction(id) {
  transactions.value = transactions.value.filter((item) => item.id !== id)
}
</script>

<template>
  <main>
    <h1>Catatan Keuangan</h1>

    <section>
      <p>Saldo: {{ formatCurrency(balance) }}</p>
      <p>Pemasukan: {{ formatCurrency(income) }}</p>
      <p>Pengeluaran: {{ formatCurrency(expense) }}</p>
    </section>

    <form @submit.prevent="addTransaction">
      <label for="description">Keterangan</label>
      <input
        id="description"
        v-model="description"
        type="text"
        placeholder="Contoh: Gaji bulanan"
        required
      />

      <label for="amount">Jumlah</label>
      <input
        id="amount"
        v-model="amount"
        type="number"
        min="1"
        placeholder="0"
        required
      />

      <label for="type">Jenis transaksi</label>
      <select id="type" v-model="type">
        <option value="income">Pemasukan</option>
        <option value="expense">Pengeluaran</option>
      </select>

      <button type="submit">Tambah catatan</button>
    </form>

    <h2>Daftar catatan</h2>

    <p v-if="transactions.length === 0">
      Belum ada catatan.
    </p>

    <ul v-else>
      <li v-for="item in transactions" :key="item.id">
        {{ item.description }} -
        {{ item.type === 'income' ? 'Pemasukan' : 'Pengeluaran' }} -
        {{ formatCurrency(item.amount) }}

        <button type="button" @click="removeTransaction(item.id)">
          Hapus
        </button>
      </li>
    </ul>
  </main>
</template>