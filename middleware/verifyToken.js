import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.cookies.token;
  if (!token || token == null)
    return res
      .status(401)
      .json({ msg: "Unauthorized, silahkan login terlebih dahulu" });
  jwt.verify(token, process.env.SECRETKEY, (err, decoded) => {
    if (err) return res.status(403).json({ msg: "Akses dilarang" });

    req.email = decoded.email;
    req.user = decoded.name;
    next()
  });
};
