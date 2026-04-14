import Penyakit from "../models/penyakitModel.js";
// import Gejala from "../models/gejalaModel.js";
import PenyakitGejala from "../models/penyakitGejalaModel.js";

export const diagnosa = async (req, res) => {
  try {
    const { gejala } = req.body;
    // format:
    // gejala: [{ id: 1, cf_user: 0.8 }, { id: 3, cf_user: 0.6 }]

    if (!gejala || gejala.length === 0)
      return res.status(400).json({ msg: "gejala tidak boleh kosong" });

    // ambil semua penyakit
    const daftarPenyakit = await Penyakit.findAll();

    let hasilAkhir = [];

    for (const penyakit of daftarPenyakit) {
      // ambil semua gejala yang cocok dengan penyakit ini
      const relasi = await PenyakitGejala.findAll({
        where: { penyakit_id: penyakit.id },
      });

      // hitung CF
      let cfCombined = 0;

      for (const itemUser of gejala) {
        const cocok = relasi.find((r) => r.gejala_id === itemUser.id);
        if (!cocok) continue;

        const cf_pakar = cocok.cf_pakar;
        const cf_user = itemUser.cf_user;
        const cf = cf_pakar * cf_user; // CF gabungan dasar

        // gabungkan cf
        cfCombined = cfCombined + cf * (1 - cfCombined);
      }

      hasilAkhir.push({
        penyakit: penyakit.nama,
        nilai_cf: cfCombined,
      });
    }

    // urutkan hasil
    hasilAkhir.sort((a, b) => b.nilai_cf - a.nilai_cf);

    res.status(200).json({
      msg: "hasil diagnosa",
      hasil: hasilAkhir,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};
