import userModel from "../../DB/user.model.js";
import { asyncHandler } from "../../utilits/error/errorHandling.js";
import { compareHashing } from "../../utilits/hash/compareHashin.js";
import { Hash } from "../../utilits/hash/hash.js";
import { generateToken } from "../../utilits/token/generateToken.js";

export const signUp = asyncHandler(async (req, res, next) => {
    const { name, email, password } = req.body;
    const emailExsit = await userModel.findOne({ email })
    if (emailExsit) {
        return next(new Error("Email already exists ", { cause: 400 }))
    }
    const hash = await Hash({ password, SALT_ROUNDS: process.env.SALT_ROUNDS })

    const user = await userModel.create({ name, email, password: hash });
    return res.status(200).json({ msg: "done", user });
})

export const signIn = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email})
    if (!user) {
        return next(new Error("email not exist ", { cause: 404 }))
    }
    const isMatch = await compareHashing({ password, hashed: user.password })
    if (!isMatch) {
        return next(new Error("Invalid password ", { cause: 401 }))
    }
    const token = await generateToken({
        payload: { email, id: user._id },
        SIGNATURE: user.role == "user" ? process.env.SIGNATURE_TOKEN_USER : process.env.SIGNATURE_TOKEN_ADMIN,
        option: { expiresIn: "1h" }
    })
    return res.status(200).json({ msg: "done", token });
})

export const getProfile = asyncHandler(async (req, res, next) => {
  return res.status(200).json({
    msg: "done",
    profile: req.user,
  })
})

