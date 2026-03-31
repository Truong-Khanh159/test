import jwt from 'jsonwebtoken';\n\nconst secret = process.env.JWT_SECRET || 'default_secret';\nconst expiresIn = process.env.JWT_EXPIRES_IN || '1d';\n\nconst generate = (payload) => jwt.sign(payload, secret, { expiresIn });\n\nconst verify = (token) => jwt.verify(token, secret);

export default { generate, verify };\n
