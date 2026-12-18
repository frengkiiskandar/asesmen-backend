import User from "../models/userModel.js";
import bcrypt, { hash } from "bcrypt";
import jwt from "jsonwebtoken";

export const getUser = async (req, res) => {
  try {
    const data = await User.findAll({
      attributes: ["id", "name", "email", "role"],
    });
    if (!data || data.length < 1) return res.json({ msg: "data kosong" });
    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const getUserById = async (req, res) => {
  try {
    const data = await User.findOne({
      where: {
        id: req.params.id,
      },
    });
    if (!data) return res.status(404).json({ msg: "user tidak ditemukan" });
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const register = async (req, res) => {
  const { name,nim, email, password, confirmPassword, role } = req.body;
  if (password !== confirmPassword)
    return res.status(400).json({ msg: "password tidak sama" });
  const salt = await bcrypt.genSalt();
  const hashPassword = await bcrypt.hash(password, salt);
  
  const cekNim = await User.findOne({
    where : {
      nim : req.body.nim
    }
  })

  if(cekNim) return res.status(400).json({msg:"NIM telah terdaftar"})

  try {
    const data = await User.create({
      name,
      email,
      nim,
      role,
      password: hashPassword,
    });
    res.status(201).json({ msg: "register berhasil", data });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const login = async (req, res) => {
  try {
    const user = await User.findOne({
      where: {
        email: req.body.email,
      },
    });
    if (!user) return res.status(404).json({ msg: "email tidak ditemukan" });
    const matchPassword = await bcrypt.compare(
      req.body.password,
      user.password,
    );
    if (!matchPassword) return res.status(400).json({ msg: "password salah" });
    const userId = user.id;
    const email = user.email;
    const name = user.name;
    const role = user.role;

    const accessToken = jwt.sign(
      {
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      process.env.SECRETKEY,
      {
        expiresIn: "1d",
      },
    );

    // jika domain fe berada pada tempat yang berbeda gunakan samesite cuy
    res.cookie("token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(200).json({ msg: "Login berhasil", token: accessToken });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const me = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ msg: "Belum login" });
    }

    const decoded = jwt.verify(token, process.env.SECRETKEY);

    const user = await User.findByPk(decoded.userId, {
      attributes: ["id", "name", "email", "role"],
    });

    if (!user) {
      return res.status(404).json({ msg: "User tidak ditemukan" });
    }

    return res.status(200).json({
      msg: "User terautentikasi",
      user,
    });
  } catch (error) {
    return res.status(401).json({
      msg: "Token tidak valid atau sudah kedaluwarsa",
    });
  }
};
export const updateUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ msg: "User tidak ditemukan" });
    }

    const updateData = {
      name,
      email,
    };

    if (password) {
      if (password !== confirmPassword) {
        return res.status(400).json({ msg: "Password tidak sama" });
      }

      updateData.password = await bcrypt.hash(password, 10);
    }

    await user.update(updateData);

    res.status(200).json({ msg: "Data berhasil diubah" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Terjadi kesalahan" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findOne({
      where: {
        id: req.params.id,
      },
    });
    if (!user) return res.status(404).json({ msg: "user tidak ditemukan" });
    await User.destroy({
      where: {
        id: user.id,
      },
    });
    return res.status(200).json({ msg: "user berhasil di hapus" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  return res.status(200).json({ msg: "Berhasil logout" });
};
