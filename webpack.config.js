import { resolve, join } from 'path';
import { readDir } from './gulp/config/read-dir.js';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';

export const webpackConfig = async (isMode) => {
	const paths = {
		src: resolve('src'),
		build: resolve('dist'),
	};

	const context = join(paths.src, 'js');

	return {
		context,
		entry: await readDir(context),
		mode: isMode ? 'development' : 'production',
		output: {
			path: join(paths.build, 'js'),
			filename: '[name].min.js',
			publicPath: '/',
		},
		module: {
			rules: [
				{
					test: /\.m?js$/,
					exclude: /node_modules/,
					use: {
						loader: 'esbuild-loader',
						options: { target: 'ES6' },
					},
					resolve: {
						fullySpecified: false,
					},
				},
				// Правило для CSS файлов (уже есть)
				{
					test: /\.css$/i,
					use: [
						isMode ? MiniCssExtractPlugin.loader : 'style-loader',
						'css-loader'
					],
				},
				// *** ДОБАВЬТЕ ЭТО ПРАВИЛО ДЛЯ SCSS/SASS ФАЙЛОВ ***
				{
					test: /\.s[ac]ss$/i, // Применяем правило ко всем файлам .scss и .sass
					use: [
						isMode ? MiniCssPlugin.loader : 'style-loader', // Извлекаем CSS в отдельный файл
						'css-loader',     // Интерпретирует @import и url() как require/import()
						'sass-loader'     // Компилирует Sass/SCSS в CSS
					],
				},
				// ОПЦИОНАЛЬНО, но рекомендуется: правила для загрузки шрифтов и изображений
				{
					test: /\.(woff|woff2|eot|ttf|otf)$/i,
					type: 'asset/resource',
					generator: {
						filename: '../fonts/[name][ext]',
					},
				},
				{
					test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
					type: 'asset/resource',
					generator: {
						filename: '../images/[name][ext]',
					},
				},
			],
		},
		plugins: [
			new MiniCssExtractPlugin({
				filename: '../css/[name].min.css',
			}),
		],
	};
};
