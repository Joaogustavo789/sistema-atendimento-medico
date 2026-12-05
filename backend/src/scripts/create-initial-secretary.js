import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import pool from '../config/db.js';
import {
  createUserService,
  listUsersService
} from '../services/users.service.js';
import { createStaffUserSchema } from '../validators/users.validator.js';

const prompt = createInterface({ input: stdin, output: stdout});

try {
  const users = await listUsersService();

  if (users.some((user) => user.perfil === 'secretaria')) {
    console.log('Já existe uma secretária. Nenhum usuário foi criado.');
  } else {
    const data = {
      nome: await prompt.question('Nome: '),
      email: await prompt.question('Email: '),
      cpf: await prompt.question('CPF (11 dígitos): '),
      telefone: await prompt.question('Telefone (opcional): '),
      senha: await prompt.question('Senha: '),
      perfil: 'secretaria'
    };

    const { error, value } = createStaffUserSchema.validate(data, {
      abortEarly: false
    });

    if (error) {
      throw new Error(error.details.map(({ message }) => message).join('\n'))
    }

    await createUserService({
      ...value,
      telefone: value.telefone || null
    })

    console.log('Primeira secretaria criada com sucesso');
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error('Não foi possível criar a primeira secretária:', message)
  process.exitCode = 1;
} finally {
  prompt.close();
  await pool.end()
};
