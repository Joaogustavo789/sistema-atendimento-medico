CREATE DATABASE IF NOT EXISTS atendimento_medico CHARACTER SET utf8mb4;

USE atendimento_medico;

CREATE TABLE usuarios (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL,
  cpf CHAR(11) NOT NULL,
  telefone VARCHAR(20),
  senha_hash VARCHAR(255) NOT NULL,
  perfil ENUM('medico', 'secretaria', 'paciente') NOT NULL,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_usuarios_email (email),
  UNIQUE KEY uq_usuarios_cpf (cpf)
);

CREATE TABLE medicos (
  usuario_id BIGINT UNSIGNED PRIMARY KEY,
  crm VARCHAR(20) NOT NULL,
  crm_uf CHAR(2) NOT NULL,
  especialidade VARCHAR(120) NOT NULL,
  UNIQUE KEY uq_medicos_crm (crm, crm_uf),
  CONSTRAINT fk_medicos_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE RESTRICT
);

CREATE TABLE pacientes (
  usuario_id BIGINT UNSIGNED PRIMARY KEY,
  data_nascimento DATE,
  CONSTRAINT fk_pacientes_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE RESTRICT
);

CREATE TABLE consultas (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  medico_id BIGINT UNSIGNED NOT NULL,
  paciente_id BIGINT UNSIGNED NOT NULL,
  data_hora DATETIME NOT NULL,
  status ENUM('agendada', 'realizada', 'cancelada') NOT NULL DEFAULT 'agendada',
  observacoes VARCHAR(1000),
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  horario_reservado DATETIME GENERATED ALWAYS AS (
    CASE WHEN status = 'agendada' THEN data_hora ELSE NULL END
  ) STORED,
  UNIQUE KEY uq_consultas_medico_horario (medico_id, horario_reservado),
  UNIQUE KEY uq_consultas_paciente_horario (paciente_id, horario_reservado),
  CONSTRAINT fk_consultas_medico FOREIGN KEY (medico_id) REFERENCES medicos(usuario_id) ON DELETE RESTRICT,
  CONSTRAINT fk_consultas_paciente FOREIGN KEY (paciente_id) REFERENCES pacientes(usuario_id) ON DELETE RESTRICT
);
