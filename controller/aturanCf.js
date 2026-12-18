
import AturanCf from "../models/aturanCf.js";
import GejalaModel from "../models/gejalaModel.js";
import SpektrumModel from "../models/spektrumModel.js";

// GET semua aturan
export const getAturanCf = async (req, res) => {
  try {
    const data = await AturanCf.findAll({
      include: [
        {
          model: SpektrumModel,
          as: "spektrum",
        },
        {
          model: GejalaModel,
          as: "gejala",
        },
      ],
      order: [["id", "DESC"]],
    });

    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Terjadi kesalahan" });
  }
};

// GET berdasarkan ID
export const getAturanCfById = async (req, res) => {
  try {
    const data = await AturanCf.findByPk(req.params.id, {
      include: [
        { model: SpektrumModel, as: "spektrum" },
        { model: GejalaModel, as: "gejala" },
      ],
    });

    if (!data) {
      return res.status(404).json({ msg: "Data tidak ditemukan" });
    }

    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Terjadi kesalahan server" });
  }
};

// POST tambah aturan
export const createAturanCf = async (req, res) => {
  const { spektrum_id, gejala_id, cf_pakar } = req.body;

  try {
    if (
      !spektrum_id ||
      !gejala_id ||
      cf_pakar === undefined ||
      cf_pakar === null ||
      cf_pakar === ""
    ) {
      return res.status(400).json({ msg: "Data tidak boleh kosong" });
    }

    const nilaiCf = Number(cf_pakar);

    if (!Number.isFinite(nilaiCf) || nilaiCf < 0 || nilaiCf > 1) {
      return res.status(400).json({
        msg: "Nilai CF harus berada di antara 0 sampai 1",
      });
    }

    const [gejala, spektrum] = await Promise.all([
      GejalaModel.findByPk(gejala_id),
      SpektrumModel.findByPk(spektrum_id),
    ]);

    if (!gejala) {
      return res.status(404).json({ msg: "Gejala tidak ditemukan" });
    }

    if (!spektrum) {
      return res.status(404).json({ msg: "Spektrum tidak ditemukan" });
    }

    const existing = await AturanCf.findOne({
      where: { spektrum_id, gejala_id },
    });

    if (existing) {
      return res.status(400).json({
        msg: "Kombinasi spektrum dan gejala sudah ada",
      });
    }

    const data = await AturanCf.create({
      spektrum_id,
      gejala_id,
      cf_pakar: nilaiCf,
    });

    const result = await AturanCf.findByPk(data.id, {
      include: [
        { model: SpektrumModel, as: "spektrum" },
        { model: GejalaModel, as: "gejala" },
      ],
    });

    return res.status(201).json({
      msg: "Aturan CF berhasil ditambahkan",
      data: result,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Terjadi kesalahan server" });
  }
};

// PATCH update aturan
export const updateAturanCf = async (req, res) => {
  const { id } = req.params;
  const { spektrum_id, gejala_id, cf_pakar } = req.body;

  try {
    const existing = await AturanCf.findByPk(id);

    if (!existing) {
      return res.status(404).json({ msg: "Aturan tidak ditemukan" });
    }

    const nilaiCf = Number(cf_pakar);

    if (
      !spektrum_id ||
      !gejala_id ||
      cf_pakar === undefined ||
      cf_pakar === null ||
      cf_pakar === "" ||
      !Number.isFinite(nilaiCf) ||
      nilaiCf < 0 ||
      nilaiCf > 1
    ) {
      return res.status(400).json({ msg: "Data aturan tidak valid" });
    }

    const [gejala, spektrum] = await Promise.all([
      GejalaModel.findByPk(gejala_id),
      SpektrumModel.findByPk(spektrum_id),
    ]);

    if (!gejala || !spektrum) {
      return res.status(404).json({
        msg: "Gejala atau spektrum tidak ditemukan",
      });
    }

    const duplicate = await AturanCf.findOne({
      where: { spektrum_id, gejala_id },
    });

    if (duplicate && duplicate.id !== existing.id) {
      return res.status(400).json({
        msg: "Kombinasi spektrum dan gejala sudah ada",
      });
    }

    await existing.update({
      spektrum_id,
      gejala_id,
      cf_pakar: nilaiCf,
    });

    const result = await AturanCf.findByPk(id, {
      include: [
        { model: SpektrumModel, as: "spektrum" },
        { model: GejalaModel, as: "gejala" },
      ],
    });

    return res.status(200).json({
      msg: "Aturan CF berhasil diperbarui",
      data: result,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Terjadi kesalahan server" });
  }
};

// DELETE aturan
export const deleteAturanCf = async (req, res) => {
  try {
    const data = await AturanCf.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({ msg: "Data tidak ditemukan" });
    }

    await data.destroy();

    return res.status(200).json({
      msg: "Aturan CF berhasil dihapus",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Terjadi kesalahan server" });
  }
};
