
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
      "https://api.vercel.com/v9/projects?limit=1",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
  const errorData = await response.json().catch(() => ({}));

  return res.status(502).json({
    success: false,
    message: "Vercel API menolak permintaan",
    vercelStatus: response.status,
    vercelErrorCode: errorData.error?.code ?? "unknown",
    vercelErrorMessage:
      errorData.error?.message ?? "Tidak ada detail error",
  });
    }

    const data = await response.json();

    return res.status(200).json({
      success: true,
      message: "NURIX berhasil terhubung ke Vercel Team",
      projectCount: data.projects?.length ?? 0,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan koneksi",
    });
  }
}
