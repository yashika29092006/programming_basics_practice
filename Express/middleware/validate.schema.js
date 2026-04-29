export const validateSchema = (schema) => {
    return (res, req, next) => {
        const status = schema.validate(req.body);
        if (e) {
            return res.json({
                error: e.details,
            });

        } else {
            next();
        }
    }
}