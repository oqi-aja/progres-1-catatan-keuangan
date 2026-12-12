CREATE TABLE transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  keterangan TEXT NOT NULL,
  jumlah INTEGER NOT NULL CHECK (jumlah > 0),
  jenis TEXT NOT NULL CHECK (jenis IN ('pemasukan', 'pengeluaran')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_created_at
ON transactions (created_at);
y