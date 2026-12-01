import { randomBytes } from "node:crypto";

export default function inviteCode() {
  return randomBytes(6).toString("base64url");
}
