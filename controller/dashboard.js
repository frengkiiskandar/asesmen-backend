import AturanCf from "../models/aturanCf.js";
import GejalaModel from "../models/gejalaModel.js";
import HasilAsesmen from "../models/hasilAsesmenModel.js";
import SpektrumModel from "../models/spektrumModel.js";

export const dashboard = async (req, res) => {
  try {
    const [totalSpektrum, totalGejala, totalAturanCf, totalHasilAsesmen] =
      await Promise.all([
        SpektrumModel.count(),
        GejalaModel.count(),
        AturanCf.count(),
        HasilAsesmen.count(),
      ]);
    res.status(200).json({
      totalSpektrum,
      totalGejala,
      totalAturanCf,
      totalHasilAsesmen,
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
