import { validationResult } from "express-validator";

export default function validate(req, res, next) {
  const errors = validationResult(req).array();
  if (errors.length) return res.status(400).json({ message: errors[0].msg, errors });
  next();
}
