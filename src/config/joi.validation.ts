import * as joi from "joi";

export const JoiValidationSchema = joi.object({

    //Reglas de validacion para las variables de entorno
    MONGODB: joi.required(), // La variable es obligatoria
    PORT: joi.number().default(3001), // Puerto por defecto 3005
    DEFAULT_LIMIT: joi.number().default(6), // Limite por defecto 7

});
