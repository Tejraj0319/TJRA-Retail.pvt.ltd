const Joi = require("joi");

const schema = Joi.object({
  site_id: Joi.string().required(),
  event_type: Joi.string().required(),
  path: Joi.string().required(),
  user_id: Joi.string().required(),
  timestamp: Joi.string().isoDate().required()
});

exports.validate = (data) => schema.validate(data);
