const validate = (schema, target = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[target], {
      abortEarly: false,
      convert: true,
    });

    if (error) {
      return res.status(400).json({
        error: 'Dados inválidos',
        details: error.details.map(({ path, message }) => ({
          campo: path.join('.'),
          mensagem: message
        }))
      });
    };

    req[target] = value;
    return next()
  };
}

export default validate;
