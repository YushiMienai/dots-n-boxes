import crypto from 'node:crypto'
import * as bcrypt from 'bcrypt'

export const getHashedPassword = async (password: string) =>
  await bcrypt.hash(password, 12)

export const comparePasswords = async (password: string, playerPassword: string) =>
  await bcrypt.compare(password, playerPassword)

export const generateRandomPassword = async () =>
  getHashedPassword(crypto.randomBytes(32).toString('base64url'))
