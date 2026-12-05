const insertUserModel = async (connection, user) => {
  const [result] = await connection.execute(
    `INSERT INTO usuarios
      (nome, email, cpf, telefone, senha_hash, perfil)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      user.nome,
      user.email,
      user.cpf,
      user.telefone ?? null,
      user.senha_hash,
      user.perfil
    ]
  );

  return result.insertId;
}

const insertDoctorModel = async (connection, userId, user) => {
  await connection.execute(
    `INSERT INTO medicos 
      (usuario_id, crm, crm_uf, especialidade)
    VALUES (?, ?, ?, ?)`,
    [
      userId,
      user.crm,
      user.crm_uf,
      user.especialidade
    ]
  )
}

const insertPatientModel = async (connection, userId, user) => {
  await connection.execute(
    `INSERT INTO pacientes 
      (usuario_id, data_nascimento)
    VALUES (?, ?)`,
    [
      userId,
      user.data_nascimento ?? null
    ]
  )
}

const userQuery = `
  SELECT u.id, u.nome, u.email, u.cpf, u.telefone, u.perfil, u.ativo, u.criado_em, u.atualizado_em, m.crm, m.crm_uf, m.especialidade, p.data_nascimento
  FROM usuarios u
  LEFT JOIN medicos m ON m.usuario_id = u.id
  LEFT JOIN pacientes p ON p.usuario_id = u.id
`;

const listUsersModel = async (executor) => {
  const [rows] = await executor.execute(`${userQuery} ORDER BY u.id`);

  return rows;
}

const getUserByIdModel = async (executor, id) => {
  const [rows] = await executor.execute(`${userQuery} WHERE u.id = ?`, [id]);

  return rows[0] ?? null;
}

const getUserByEmailForAuthModel = async (executor, email) => {
  const [rows] = await executor.execute(
    `SELECT id, nome, email, senha_hash, perfil, ativo
     FROM usuarios
     WHERE email = ?
    `, [email]
  );

  return rows[0] ?? null;
};

export {
  insertUserModel,
  insertDoctorModel,
  insertPatientModel,
  listUsersModel,
  getUserByIdModel,
  getUserByEmailForAuthModel
};
