import SpektrumModel from "../models/spektrumModel.js";
import Mahasiswa from "../models/mahasiswaModel.js";
import HasilAsesmen from "../models/hasilAsesmenModel.js";
import DetailHasilAsesmen from "../models/detailHasilAsesmenModel.js";
import AturanCf from "../models/aturanCf.js";
import { Op } from "sequelize";

export const diagnosa = async (req, res) => {
  try {
    const { mahasiswa, gejala } = req.body;
    if (!mahasiswa?.nama || !mahasiswa?.nim) {
      return res.status(400).json({
        msg: "Nama dan NIM wajib diisi",
      });
    }

    // Validasi input
    if (!Array.isArray(gejala) || gejala.length === 0) {
      return res.status(400).json({
        msg: "Gejala tidak boleh kosong",
      });
    }
    // Cari mahasiswa berdasarkan NIM
    let dataMahasiswa = await Mahasiswa.findOne({
      where: {
        nim: mahasiswa.nim,
      },
    });

    // Jika belum terdaftar, simpan mahasiswa baru
    if (!dataMahasiswa) {
      dataMahasiswa = await Mahasiswa.create({
        nama: mahasiswa.nama,
        nim: mahasiswa.nim,
        email: mahasiswa.email || null,
        fakultas: mahasiswa.fakultas || null,
        jurusan: mahasiswa.jurusan || null,
      });
    }
    // Ambil ID gejala yang dipilih user
    const gejalaIds = gejala.map((g) => Number(g.id));

    // Ambil aturan CF berdasarkan gejala yang dipilih
    const relasi = await AturanCf.findAll({
      where: {
        gejala_id: {
          [Op.in]: gejalaIds,
        },
      },
    });

    if (relasi.length === 0) {
      return res.status(404).json({
        msg: "Tidak ditemukan aturan CF untuk gejala tersebut",
      });
    }

    // Ambil ID spektrum yang memiliki relasi dengan gejala
    const spektrumIds = [...new Set(relasi.map((r) => r.spektrum_id))];

    // Ambil data spektrum
    const daftarSpektrum = await SpektrumModel.findAll({
      where: {
        id: {
          [Op.in]: spektrumIds,
        },
      },
    });

    let hasilAkhir = [];

    // Hitung CF masing-masing spektrum
    for (const spektrum of daftarSpektrum) {
      const relasiSpektrum = relasi.filter(
        (r) => r.spektrum_id === spektrum.id,
      );

      let cfCombined = 0;

      for (const itemUser of gejala) {
        const cocok = relasiSpektrum.find(
          (r) => r.gejala_id === Number(itemUser.id),
        );

        if (!cocok) continue;

        // CF gejala = CF User × CF Pakar
        const cf = Number(cocok.cf_pakar) * Number(itemUser.cf_user);

        // Kombinasi CF
        cfCombined = cfCombined + cf * (1 - cfCombined);
      }

      hasilAkhir.push({
        spektrum_id: spektrum.id,
        spektrum: spektrum.namaSpektrum,
        deskripsi: spektrum.deskripsi,
        saran: spektrum.saran,
        nilai_cf: Number(cfCombined.toFixed(4)),
        persentase: Number((cfCombined * 100).toFixed(2)),
      });
    }

    // Urutkan berdasarkan nilai CF tertinggi
    hasilAkhir.sort((a, b) => b.nilai_cf - a.nilai_cf);
    // Ambil hasil spektrum tertinggi
    const spektrumTertinggi = hasilAkhir[0];

    // Simpan hasil asesmen
    const dataHasil = await HasilAsesmen.create({
      mahasiswa_id: dataMahasiswa.id,
      spektrum_dominan_id: spektrumTertinggi.spektrum_id,
      nilai_cf_dominan: spektrumTertinggi.nilai_cf,
      tanggal_asesmen: new Date(),
    });

    // Simpan seluruh detail hasil spektrum
    const detailHasil = hasilAkhir.map((item) => ({
      hasil_asesmen_id: dataHasil.id,
      spektrum_id: item.spektrum_id,
      nilai_cf: item.nilai_cf,
      persentase: item.persentase,
    }));

    await DetailHasilAsesmen.bulkCreate(detailHasil);

    return res.status(200).json({
      msg: "Hasil asesmen berhasil dihitung",
      tanggalAsesmen: dataHasil.createdAt,
      hasil: hasilAkhir,
    });
  } catch (error) {
    console.error("Error diagnosa:", error);

    return res.status(500).json({
      msg: "Terjadi kesalahan pada proses asesmeen",
    });
  }
};
