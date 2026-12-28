const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
    /* +++++ entry +++++ */
    entry: __dirname + '/src/index.js',

    /* +++++ the renderer has no access to node, see preload.js +++++ */
    target: 'web',

    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: [{
                    loader: 'babel-loader',
                    options: {
                        presets: [
                            '@babel/preset-env',
                            // the default creates development code which fails in production mode
                            ['@babel/preset-react', { development: false }]
                        ]
                    }
                }]
            },
            {
                test: /\.s?css$/,
                exclude: /node_modules/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader',
                    'sass-loader'
                ]
            },
            {
                test: /\.svg$/,
                exclude: /node_modules/,
                type: 'asset/source'
            }
        ]
    },

    /* +++++ plugins +++++ */
    plugins: [
        new MiniCssExtractPlugin()
    ]
};
