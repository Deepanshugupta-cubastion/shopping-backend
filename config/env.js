const dotenv = require('dotenv');
dotenv.config();

function requireEnv(name) {
    const value = process.env[name];
    if (!value) {
        console.error(`Missing required environment variable: ${name}`);
        process.exit(1); 
    }
    return value;
}

module.exports = {
    JWT_SECRET: requireEnv('JWT_SECRET'),
    ENCRYPTION_KEY: requireEnv('ENCRYPTION_KEY'),
};
