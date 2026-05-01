export const EnvConfiguration = () => ({
    environment: process.env.NODE_ENV || 'dev',
    dbPassword: process.env.DB_PASSWORD,
    dbName: process.env.DB_NAME,
    dbHost: process.env.DB_HOST,
    dbPort: process.env.DB_PORT || 3307,
    port: process.env.PORT || 3000,
});