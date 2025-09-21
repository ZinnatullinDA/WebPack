const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';

  return {
    entry: './src/index.js',
    output: {
      filename: isProd ? 'js/bundle.[contenthash].js' : 'js/bundle.js',
      path: path.resolve(__dirname, 'dist'),
      assetModuleFilename: 'assets/[name][ext]',
    },
    module: {
      rules: [
        {
          test: /\.css$/i,
          use: [MiniCssExtractPlugin.loader, 'css-loader'],
        },
        // если будут картинки/шрифты, раскомментируйте:
        // { test: /\.(png|jpe?g|gif|svg|woff2?)$/i, type: 'asset/resource' },
      ],
    },
    plugins: [
      new CleanWebpackPlugin(),
      new HtmlWebpackPlugin({
        template: './src/index.html',
      }),
      new MiniCssExtractPlugin({
        filename: isProd ? 'css/styles.[contenthash].css' : 'css/styles.css',
      }),
    ],
    devtool: isProd ? 'source-map' : 'eval-cheap-module-source-map',
    // чтобы импорты без расширений работали удобнее
    resolve: {
      extensions: ['.js'],
    },
    // чтобы сборка не падала по мелочам в dev
    stats: 'minimal',
  };
};
