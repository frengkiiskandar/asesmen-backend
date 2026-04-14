import User from "../models/userModel.js";
import bcrypt, { hash } from "bcrypt";
import jwt from "jsonwebtoken";

export const getUser = async (req, res) => {
  try {
    const data = await User.findAll({
      attributes: ["id", "name", "email"],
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
  const { name, email, password, confirmPassword } = req.body;
  if (password !== confirmPassword)
    return res.status(400).json({ msg: "password tidak sama" });
  const salt = await bcrypt.genSalt();
  const hashPassword = await bcrypt.hash(password, salt);

  try {
    const data = await User.create({
      name,
      email,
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

    const accessToken = jwt.sign(
      { userId, name, email },
      process.env.SECRETKEY,
      {
        expiresIn: "1d",
      },
    );
    res.cookie("token", accessToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.status(200).json({ msg: "Login berhasil", token: accessToken });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const updateUser = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;
  if (password !== confirmPassword)
    return res.status(400).json({ msg: "password tidak sama" });
  const salt = await bcrypt.genSalt();
  const hashPassword = await bcrypt.hash(password, salt);
  try {
    await User.update(
      {
        name,
        email,
        password: hashPassword,
      },
      {
        where: {
          id: req.params.id,
        },
      },
    );
    res.status(200).json({ msg: "data berhasil diubah" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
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
  try {
    const token = req.cookies.token;
    if (!token) return res.sendStatus(204);
    res.clearCookie("token");
    return res.status(200).json({ msg: "berhasil logout" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};
