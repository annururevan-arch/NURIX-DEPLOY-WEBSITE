
export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed",
    });
  }

  const token = process.env.VERCEL_TOKEN;

  if (!token) {
    return res.status(500).json({
      success: false,
      message: "VERCEL_TOKEN belum dikonfigurasi",
    });
  }

  try {
    const response = await fetch(
      "https://api.vercel.com/v2/user",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        success: false,
        message: "Koneksi ke Vercel API gagal",
      });
    }

    return res.status(200).json({
      success: true,
      message: "NURIX berhasil terhubung ke Vercel API",
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan koneksi",
    });
  }
}
