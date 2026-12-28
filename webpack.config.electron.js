const { merge } = require('webpack-merge');
const baseConfig = require('./webpack.config.base');

module.exports = merge(baseConfig, {
    output: {
        path: __dirname + '/build/',
        publicPath: './build/',
        filename: 'bundle.js'
    },
    // files are loaded from disk, download size does not matter
    performance: {
        hints: false
    }
});
