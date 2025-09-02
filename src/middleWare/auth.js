import userModel from "../DB/user.model.js"
import { asyncHandler } from "../utilits/error/errorHandling.js"
import { verifyToken } from "../utilits/token/verifyToken.js"

export const authentication = asyncHandler(async (req, res, next) => {
    const { authorization } = req.headers

    if (!authorization || !authorization.startsWith("Bearer ")) {
        return next(new Error("Authorization header must be in the format: Bearer <token>", { cause: 401 }))
    }
    const token = authorization.split(" ")[1]
    try {
        const decoded = await verifyToken({
            token,
            SIGNATURE: process.env.SIGNATURE_TOKEN_USER
        })

        if (!decoded?.id) {
            return next(new Error("Invalid token payload", { cause: 401 }))
        }

        const user = await userModel.findById(decoded.id).select("-password")
        if (!user) {
            return next(new Error("User not found", { cause: 404 }))
        }
        req.user = user
        next()
    } catch (error) {
        return next(new Error("Invalid or expired token", { cause: 401 }))
    }
})
