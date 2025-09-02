import joi from 'joi';
import { generalRules } from '../../utilits/generalRules/index.js';

export const signUpSchema = {
    body: joi.object({
        name: joi.string().alphanum().min(2).max(10).required(),
        email: generalRules.email.required(),
        password: generalRules.password.required(),
        id: generalRules.objectId
    }).required()
}

export const signInSchema = {
    body: joi.object({
        email: generalRules.email.required(),
        password: generalRules.password.required(),
    }).required()
}