CREATE TABLE IF NOT EXISTS tickets (
  uuid TEXT PRIMARY KEY,
  transaction_id TEXT NOT NULL,
  serial TEXT NOT NULL UNIQUE,
  issued_at TEXT NOT NULL,
  cashier TEXT NOT NULL,
  ticket_type TEXT NOT NULL DEFAULT 'Tiket Dewasa',
  price INTEGER NOT NULL,
  transaction_qty INTEGER NOT NULL,
  parking INTEGER NOT NULL DEFAULT 0,
  discount_qty INTEGER NOT NULL DEFAULT 0,
  discount_amount INTEGER NOT NULL DEFAULT 0,
  transaction_total INTEGER NOT NULL,
  note TEXT
);
CREATE INDEX IF NOT EXISTS idx_tickets_transaction ON tickets(transaction_id);
