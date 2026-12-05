const appointmentQuery = `
  SELECT id, medico_id, paciente_id, data_hora, status, observacoes, criado_em, atualizado_em FROM consultas
`;

const insertAppointmentModel = async (executor, appointment) => {
  const [result] = await executor.execute(
    `INSERT INTO consultas
      (medico_id, paciente_id, data_hora, observacoes)
     VALUES (?, ?, ?, ?)
    `, [
      appointment.medico_id,
      appointment.paciente_id,
      appointment.data_hora,
      appointment.observacoes ?? null,
    ]
  );

  return result.insertId;
};

const getAppointmentByIdModel = async (executor, id) => {
  const [rows] = await executor.execute(
    `${appointmentQuery} WHERE id = ?`, [id]
  );

  return rows[0] ?? null;
}

const updateAppointmentModel = async (executor, id, appointment) => {
  const [result] = await executor.execute(
    `UPDATE consultas
     SET medico_id = ?, paciente_id = ?, data_hora = ?, observacoes = ?
     WHERE id = ? AND status = 'agendada'
    `, [
      appointment.medico_id,
      appointment.paciente_id,
      appointment.data_hora,
      appointment.observacoes ?? null,
      id
    ]
  );

  return result.affectedRows;
};

const cancelAppointmentModel = async (executor, id) => {
  const [result] = await executor.execute(
    `UPDATE consultas 
     SET status = 'cancelada' 
     WHERE id = ? AND status = 'agendada'
    `, [id]
  );

  return result.affectedRows;
};

export {
  insertAppointmentModel,
  getAppointmentByIdModel,
  updateAppointmentModel,
  cancelAppointmentModel
};
