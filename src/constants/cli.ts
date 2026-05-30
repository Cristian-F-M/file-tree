import pkg from '@./package.json'
import type { Options } from 'boxen'
import cfonts from 'cfonts'
import columnify from 'columnify'
import pc from 'picocolors'

const columnifyOptions = {
	showHeaders: false,
	columnSplitter: '    '
} satisfies columnify.GlobalOptions

const usageColumns = [
	{
		command: 'tree <dir>',
		description: 'Generates a tree structure for the specified directory.',
		example: 'tree documents'
	},
	{
		command: 'tree <dir> [flags]',
		description: 'Modifies the output format using optional flags.',
		example: 'tree documents --icons'
	}
]

const flagsColumns = [
	{
		flag: '--copy',
		short: '-c',
		negative: '--no-copy',
		description: 'Automatically copy the generated tree to your clipboard.',
		default: true
	},
	{
		flag: '--icons',
		short: null,
		negative: '--no-icons',
		description: 'Include folder and file icons (📁/📄) in the output.',
		default: false
	},
	{
		flag: '--hidden-locations',
		short: null,
		negative: '--no-hidden-locations',
		description: 'Include hidden files and folders in the output.',
		default: false
	},
	{
		flag: '--exclude',
		short: '-e',
		negative: null,
		description: 'Exclude specific files or folders from the tree.',
		default: "['node_modules']",
		multiple: true
	},
	{
		flag: '--help',
		short: '-h',
		negative: null,
		description: 'Show this help message.',
		default: false
	}
]

const renderedTitle = cfonts.render('file-tree', {
	font: 'block',
	colors: ['system', 'white']
})

export const boxenOptions = {
	padding: 1,
	margin: 1,
	textAlignment: 'center',
	borderColor: 'yellow'
} satisfies Options

const TITLE = renderedTitle ? renderedTitle.string : 'File-Tree'

export const treeMessage = `

${TITLE}
${pc.gray(`v${pkg.version}`)}
${pc.green('@cmorales')}

{tree}
`

export const helpMessage = `
${TITLE}
${pkg.description}

${pc.gray(`v${pkg.version}`)}
${pc.green(`@cmorales`)}



${pc.green('Usage')}:
${columnify(usageColumns, columnifyOptions)}


${pc.green('Flags')}:

${columnify(flagsColumns, { ...columnifyOptions, showHeaders: true, headingTransform: (head) => pc.bold(head) })}



${pc.green(pc.bold('Author'))}:
  Cristian Morales (${pc.blue('@cmorales')})
  GitHub: https://github.com/Cristian-F-M
  X: https://x.com/Morales_M20


${pc.green(pc.bold('Support'))}:
  If you find this useful, support my work:
  https://www.buymeacoffee.com/cmorales
`

export const needUpdateMessage = `✨ New version available: ${pc.gray('{current}')} → ${pc.underline(pc.bold(pc.green('{latest}')))}
run ${pc.bold(pc.cyan('tree --upgrade'))} to update`

export const needDowngradeMessage = `⏳ Wait... you are from the future?!
Your version: ${pc.gray('{current}')} → Latest: ${pc.underline(pc.bold(pc.green('{latest}')))}

Marty, we need to go back to the past!
run ${pc.bold(pc.blue('tree --upgrade'))} to sync`