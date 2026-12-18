import Mahasiswa from "../models/mahasiswaModel.js";
import { Op } from "sequelize";

export const getMahasiswa = async (req, res) => {
  try {
    const { search } = req.query;

    const where = {};

    if (search) {
      where[Op.or] = [
        { nama: { [Op.like]: `%${search}%` } },
        { nim: { [Op.like]: `%${search}%` } },
      ];
    }

    const response = await Mahasiswa.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json(response);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Terjadi kesalahan" });
  }
};

export default getMahasiswa;