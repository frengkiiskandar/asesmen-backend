import PenyakitGejala from "../models/penyakitGejalaModel.js";

export const getPenyakitGejala = async (req, res) => {
  try {
    const data = await PenyakitGejala.findAll();

    if (!data || data.length < 1)
      return res.status(404).json({ msg: "data kosong" });

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const getPenyakitGejalaById = async (req, res) => {
  const { id } = req.params;

  try {
    const data = await PenyakitGejala.findOne({
      where: { id },
    });

    if (!data) {
      return res.status(404).json({ msg: "data tidak ditemukan" });
    }

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan server" });
  }
};


export const createPenyakitGejala = async (req, res) => {
  const { penyakit_id, gejala_id, cf_pakar } = req.body;

  try {
    const existing = await PenyakitGejala.findOne({
      where: {
        penyakit_id,
        gejala_id
      }
    });

    if (existing) {
      return res.status(400).json({
        msg: "Relasi penyakit dan gejala sudah ada"
      });
    }

    // buat relasi baru
    const data = await PenyakitGejala.create({
      penyakit_id,
      gejala_id,
      cf_pakar
    });

    return res.status(201).json({
      msg: "Relasi berhasil ditambahkan",
      data
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Terjadi kesalahan server" });
  }
};

export const updatePenyakitGejala = async (req, res) => {
  const { id } = req.params;
  const { penyakit_id, gejala_id, cf_pakar } = req.body;

  try {
    // cek apakah data exist
    const existing = await PenyakitGejala.findByPk(id);
    if (!existing) {
      return res.status(404).json({ msg: "data relasi tidak ditemukan" });
    }

    // validasi: cek apakah kombinasi penyakit_id + gejala_id sudah ada di baris lain
    const duplicate = await PenyakitGejala.findOne({
      where: {
        penyakit_id,
        gejala_id,
      },
    });

    if (duplicate && duplicate.id != id) {
      return res.status(400).json({
        msg: "relasi penyakit & gejala sudah ada, tidak boleh duplikat",
      });
    }

    // update
    await existing.update({
      penyakit_id,
      gejala_id,
      cf_pakar,
    });

    res.status(200).json({
      msg: "data relasi berhasil diperbarui",
      data: existing,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan server" });
  }
};

export const deletePenyakitGejala = async (req, res) => {
  const { id } = req.params;

  try {
    const data = await PenyakitGejala.findOne({
      where: { id }
    });

    if (!data) {
      return res.status(404).json({ msg: "data tidak ditemukan" });
    }

    await PenyakitGejala.destroy({
      where: { id }
    });

    res.status(200).json({ msg: "relasi berhasil dihapus" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan server" });
  }
};
