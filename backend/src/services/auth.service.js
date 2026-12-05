import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import { getUserByEmailForAuthModel } from '../models/users.model.js';

const createInvalidCredentialsError = () => {
  const error = new Error('E-mail ou senha inválidos');
  error.statusCode = 401;
  return error;
};

const loginUserService = async ({ email, senha }) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET não está configurada');
  };

  const user = await getUserByEmailForAuthModel(pool, email);

  if (!user || !user.ativo) {
    throw createInvalidCredentialsError();
  };

  const passwordMatches = await bcrypt.compare(senha, user.senha_hash)

  if (!passwordMatches) {
    throw createInvalidCredentialsError();
  };

  const token = jwt.sign(
    {
      sub: String(user.id),
      perfil: user.perfil
    },
    secret,
    {
      expiresIn: '1h'
    }
  );

  return {
    token,
    user: {
      id: user.id,
      nome: user.nome,
      email: user.email,
      perfil: user.perfil
    }
  };
};

export {
  loginUserService
}