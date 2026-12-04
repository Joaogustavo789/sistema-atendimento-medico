import bcrypt from 'bcryptjs';
import pool from '../config/db.js';
import {
  insertUserModel,
  insertDoctorModel,
  insertPatientModel,
  listUsersModel,
  getUserByIdModel
} from '../models/users.model.js';

const createUserService = async (data) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const senha_hash = await bcrypt.hash(data.senha, 12);
    const userId = await insertUserModel(connection, {
      ...data,
      senha_hash
    });

    if (data.perfil === 'medico') {
      await insertDoctorModel(connection, userId, data)
    } else if (data.perfil === 'paciente') {
      await insertPatientModel(connection, userId, data)
    }

    const user = await getUserByIdModel(connection, userId);

    await connection.commit();

    return user;
  } catch (error) {
    await connection.rollback();

    if (error.code === 'ER_DUP_ENTRY') {
      error.statusCode = 409;
      error.message = 'E-mail, CPF ou CRM já cadastrado';
    }

    throw error;
  } finally {
    connection.release();
  }
};

const listUsersService = async () => {
  return listUsersModel(pool)
};

const getUserByIdService = async (id) => {
  return getUserByIdModel(pool, id)
}

export {
  createUserService,
  listUsersService,
  getUserByIdService
};
