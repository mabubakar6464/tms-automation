const { defineConfig } = require('cypress');
const baseConfig = require('./cypress.config.js');
require('dotenv').config('./.env.stage' );

const e2eOverride = {
    BASE_URL: 'https://tms-stage.spotter.ai'
}
const envOverride = {
    validUsername: process.env.USERNAME_STAGE,
    validPassword: process.env.PASSWORD_STAGE
}

module.exports = defineConfig({
    ...baseConfig,
    e2e: {
        ...baseConfig.e2e,
        ...e2eOverride
    },
    env: {
        ...baseConfig.env,
        ...envOverride
    }
});