
import Penyakit from "../models/penyakitModel.js";
import Gejala from "../models/gejalaModel.js";
import PenyakitGejala from "../models/penyakitGejalaModel.js";
import { Op } from "sequelize";

export const diagnosa = async (req, res) => {
  try {
    const { gejala } = req.body;

    if (!gejala || gejala.length === 0) {
      return res.status(400).json({ msg: "gejala tidak boleh kosong" });
    }

    // ambil id gejala user
    const gejalaIds = gejala.map((g) => g.id);

    // ambil semua relasi penyakit-gejala yang relevan
    const relasi = await PenyakitGejala.findAll({
      where: {
        gejala_id: { [Op.in]: gejalaIds }
      }
    });

    // ambil semua penyakit yang muncul pada relasi
    const penyakitIds = [...new Set(relasi.map((r) => r.penyakit_id))];

    const daftarPenyakit = await Penyakit.findAll({
      where: { id: { [Op.in]: penyakitIds } }
    });

    let hasilAkhir = [];

    for (const penyakit of daftarPenyakit) {
      const relasiPenyakit = relasi.filter(
        (r) => r.penyakit_id === penyakit.id
      );

      let cfCombined = 0;

      for (const itemUser of gejala) {
        const cocok = relasiPenyakit.find(
          (r) => r.gejala_id === itemUser.id
        );
        if (!cocok) continue;

        const cf = cocok.cf_pakar * itemUser.cf_user;

        cfCombined = cfCombined + cf * (1 - cfCombined);
      }

      hasilAkhir.push({
        penyakit: penyakit.namaPenyakit,
        deskripsi: penyakit.deskripsi,
        pencegahan: penyakit.pencegahan,
        nilai_cf: parseFloat(cfCombined.toFixed(4)),
      });
    }

    hasilAkhir.sort((a, b) => b.nilai_cf - a.nilai_cf);
    // ambil yang paling atas dari index pertama
    const hasilTeratas = hasilAkhir[0]

    res.status(200).json({
      msg: "hasil diagnosa",
      hasil: hasilTeratas,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};
