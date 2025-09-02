import jwt from "jsonwebtoken";

export const generateToken = ({ payload = {}, option = {} }) => {
  return jwt.sign(payload, process.env.SECRET_KEY, { ...option });
}
