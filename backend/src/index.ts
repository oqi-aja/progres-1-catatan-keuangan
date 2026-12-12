import { Hono } from 'hono'

type Bindings = {
  DB: D1Database
}

type Transaction = {
  id: number
  keterangan: string
  jumlah: number
  jenis: 'pemasukan' | 'pengeluaran'
  created_at: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.get('/', (c) => {
  return c.text('API Catatan Keuangan aktif')
})

app.get('/api/transactions', async (c) => {
  const result = await c.env.DB
    .prepare(
      `SELECT id, keterangan, jumlah, jenis, created_at
       FROM transactions
       ORDER BY created_at DESC, id DESC`
    )
    .all<Transaction>()

  return c.json(result.results)
})

app.post('/api/transactions', async (c) => {
  const body = await c.req.json<{
    keterangan?: string
    jumlah?: number
    jenis?: string
  }>()

  const keterangan = body.keterangan?.trim()
  const jumlah = Number(body.jumlah)
  const jenis = body.jenis

  if (
    !keterangan ||
    !Number.isFinite(jumlah) ||
    jumlah <= 0 ||
    (jenis !== 'pemasukan' && jenis !== 'pengeluaran')
  ) {
    return c.json({ error: 'Data transaksi tidak valid.' }, 400)
  }

  const result = await c.env.DB
    .prepare(
      `INSERT INTO transactions (keterangan, jumlah, jenis)
       VALUES (?, ?, ?)`
    )
    .bind(keterangan, jumlah, jenis)
    .run()

  return c.json(
    {
      id: result.meta.last_row_id,
      keterangan,
      jumlah,
      jenis,
    },
    201
  )
})

app.delete('/api/transactions/:id', async (c) => {
  const id = Number(c.req.param('id'))

  if (!Number.isInteger(id) || id <= 0) {
    return c.json({ error: 'ID transaksi tidak valid.' }, 400)
  }

  const result = await c.env.DB
    .prepare('DELETE FROM transactions WHERE id = ?')
    .bind(id)
    .run()

  if (result.meta.changes === 0) {
    return c.json({ error: 'Transaksi tidak ditemukan.' }, 404)
  }

  return c.body(null, 204)
})

export default app
