
export async function onRequestGet({ params, env }) {
  try {
    const uuid = params.uuid;

    if (!uuid) {
      return Response.json(
        { valid: false, message: "Kode tiket tidak ditemukan." },
        { status: 400 }
      );
    }

    const ticket = await env.DB.prepare(`
      SELECT
        uuid,
        transaction_id,
        serial,
        issued_at,
        cashier,
        ticket_type,
        price,
        transaction_qty,
        parking,
        discount_qty,
        discount_amount,
        transaction_total,
        note
      FROM tickets
      WHERE uuid = ?
    `).bind(uuid).first();

    if (!ticket) {
      return Response.json({
        valid: false,
        message: "TIKET TIDAK VALID atau tidak ditemukan."
      }, { status: 404 });
    }

    return Response.json({
      valid: true,
      message: "TIKET ASLI DAN TERDAFTAR",
      ticket
    });

  } catch (error) {
    return Response.json({
      valid: false,
      message: "Terjadi kesalahan saat memeriksa tiket."
    }, { status: 500 });
  }
}
