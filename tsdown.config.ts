import { defineConfig } from 'tsdown'

export default defineConfig([
	{
		entry: 'cli.ts',
		banner: { js: '#!/usr/bin/env node' },
		format: 'esm',
		dts: false,
		minify: true,
		clean: true
	},
	{
		entry: 'index.ts',
		format: ['esm', 'cjs'],
		dts: true,
		minify: false,
		clean: true
	}
])