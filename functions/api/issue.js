
export async function onRequestPost({ request, env }) {
  try {
    if (!env.DB) {
      return Response.json(
        { error: "Database D1 belum terhubung." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const qty = Math.floor(Number(body.qty));
    const price = Math.max(0, Math.floor(Number(body.price) || 0));
    const parking = Math.max(0, Math.floor(Number(body.parking) || 0));
    const cashier = String(body.cashier || "Petugas").slice(0, 100);
    const note = String(body.note || "").slice(0, 500);

    if (!Number.isInteger(qty) || qty < 1 || qty > 200) {
      return Response.json(
        { error: "Jumlah tiket harus 1 sampai 200." },
        { status: 400 }
      );
    }

    const now = new Date();
    const date = now.toISOString().slice(0, 10).replaceAll("-", "");
    const tx = date + crypto.randomUUID().replaceAll("-", "").slice(0, 6).toUpperCase();

    const discountQty = Math.floor(qty / 10);
    const discountAmount = discountQty * price;
    const total = qty * price - discountAmount + parking;

    const tickets = [];

    for (let i = 1; i <= qty; i++) {
      const uuid = crypto.randomUUID();
      const serial = `${tx}-${String(i).padStart(2, "0")}`;

      await env.DB.prepare(`
        INSERT INTO tickets
        (uuid, transaction_id, serial, issued_at, cashier,
         ticket_type, price, transaction_qty, parking,
         discount_qty, discount_amount, transaction_total, note)
        VALUES (?, ?, ?, ?, ?, 'Tiket Dewasa', ?, ?, ?, ?, ?, ?, ?)
      `).bind(
        uuid,
        tx,
        serial,
        now.toISOString(),
        cashier,
        price,
        qty,
        parking,
        discountQty,
        discountAmount,
        total,
        note
      ).run();

      tickets.push({
        uuid,
        serial,
        verifyUrl: new URL(
          `/verifikasi.html?id=${encodeURIComponent(uuid)}`,
          request.url
        ).toString()
      });
    }

    return Response.json({
      transactionId: tx,
      tickets
    });

  } catch (e) {
    return Response.json(
      { error: "Gagal menerbitkan tiket: " + e.message },
      { status: 500 }
    );
  }
}
