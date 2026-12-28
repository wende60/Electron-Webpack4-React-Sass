const { merge } = require('webpack-merge');
const baseConfig = require('./webpack.config.base');

module.exports = merge(baseConfig, {
    output: {
        path: __dirname + '/build/',
        publicPath: '/build/',
        filename: 'bundle.js'
    },
    devServer: {
        static: { directory: __dirname, watch: false },
        port: 4000
    }
});
