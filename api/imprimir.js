// Función de Vercel: recibe el ticket en PDF y lo manda por correo a la dirección de tu impresora.
// Las impresoras Wi-Fi con "imprimir por correo" imprimen solas los PDF que reciben.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido.' });

  const { SUPABASE_URL, SUPABASE_ANON_KEY, SMTP_USER, SMTP_PASS, PRINTER_EMAIL } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !PRINTER_EMAIL) {
    return res.status(503).json({ error: 'La impresión por internet todavía no está configurada en el servidor.' });
  }

  // 1) Solo pueden imprimir usuarios con sesión iniciada en Supabase
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token || !SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return res.status(401).json({ error: 'Inicia sesión para enviar el ticket a la impresora.' });
  }
  try {
    const u = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } });
    if (!u.ok) return res.status(401).json({ error: 'Tu sesión expiró. Inicia sesión otra vez.' });
  } catch (e) {
    return res.status(502).json({ error: 'No se pudo verificar tu sesión.' });
  }

  // 2) Validar que sea realmente un PDF pequeño
  const { pdf, folio } = req.body || {};
  if (typeof pdf !== 'string' || pdf.length > 3000000) return res.status(400).json({ error: 'Ticket inválido o demasiado grande.' });
  const buf = Buffer.from(pdf, 'base64');
  if (buf.subarray(0, 4).toString() !== '%PDF') return res.status(400).json({ error: 'El archivo no es un PDF.' });
  const folioSeguro = String(folio || 'ticket').replace(/[^A-Za-z0-9-]/g, '').slice(0, 20) || 'ticket';

  // 3) Enviar a la impresora
  try {
    const nodemailer = require('nodemailer'); // se carga aquí para poder mostrar el error en los logs si falta
    const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: SMTP_USER, pass: SMTP_PASS } });
    await transporter.sendMail({
      from: SMTP_USER,
      to: PRINTER_EMAIL,
      subject: `Ticket ${folioSeguro}`,
      text: 'Ticket de Kaué Coffee.',
      attachments: [{ filename: `Ticket_${folioSeguro}.pdf`, content: buf, contentType: 'application/pdf' }]
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Error al enviar a la impresora:', e.message);
    return res.status(500).json({ error: 'No se pudo enviar el ticket a la impresora.' });
  }
};
