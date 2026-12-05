import jwt from 'jsonwebtoken';

const unauthorized = (res) => {
  return res.status(401).json({ error: 'Token ausente, inválido ou expirado' })
}

const authenticateToken = (req, res, next) => {
  const authorization = req.get('authorization');
  const match = authorization?.match(/^Bearer\s+(.+)$/i);
  const token = match?.[1]?.trim();

  if (!token) {
    return unauthorized(res);
  }

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return next(new Error('JWT_SECRET não está configurada'));
  }

  let payload;

  try {
    payload = jwt.verify(token, secret);
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return unauthorized(res);
    }

    return next(error);
  }

  const validProfiles = ['medico', 'secretaria', 'paciente'];

  if (typeof payload === 'string' || typeof payload.sub !== 'string' || !validProfiles.includes(payload.perfil)) {
    return unauthorized(res);
  }

  req.user = {
    id: payload.sub,
    perfil: payload.perfil
  }

  return next();
};

const authorizeRoles = (...allowedProfiles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Autenticação necessária' })
  }

  if (!allowedProfiles.includes(req.user.perfil)) {
    return res.status(403).json({
      error: 'Seu perfil não tem permissão para esta operação'
    });
  }

  return next()
}

export {
  authenticateToken,
  authorizeRoles
};
