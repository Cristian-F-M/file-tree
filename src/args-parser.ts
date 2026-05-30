import type util from 'node:util'

export const argsParserConfig = {
	args: process.argv.slice(2),
	strict: true,
	allowPositionals: true,
	allowNegative: true,
	options: {
		copy: {
			type: 'boolean',
			default: true,
			short: 'c'
		},
		icons: {
			type: 'boolean',
			default: false
		},
		'hidden-locations': {
			type: 'boolean',
			default: false
		},
		exclude: {
			type: 'string',
			default: ['node_modules'],
			multiple: true,
			short: 'e'
		},
		help: {
			type: 'boolean',
			default: false,
			short: 'h'
		}
	}
} satisfies util.ParseArgsConfig