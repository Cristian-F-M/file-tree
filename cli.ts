import pkg from '@./package.json'
import path from 'node:path'
import util from 'node:util'
import boxen from 'boxen'
import clipboard from 'clipboardy'
import pc from 'picocolors'
import pupa from 'pupa'
import semver from 'semver'
import updateNotifier from 'update-notifier'
import { argsParserConfig } from '@/args-parser'
import {
	boxenOptions,
	helpMessage,
	needDowngradeMessage,
	needUpdateMessage,
	treeMessage
} from '@/constants/cli'
import tree from '.'

let fetched = false

process.on('beforeExit', async () => {
	if (fetched) return

	const notifier = updateNotifier({ pkg })

	const { latest } = await notifier.fetchInfo()
	fetched = true

	const current = pkg.version

	if (semver.gt(latest, current)) {
		console.log(
			boxen(pupa(needUpdateMessage, { latest, current }), boxenOptions)
		)
	}

	if (semver.lt(latest, current)) {
		console.log(
			boxen(pupa(needDowngradeMessage, { latest, current }), boxenOptions)
		)
	}
})

async function main() {
	const { values, positionals } = util.parseArgs(argsParserConfig)

	if (values.help) {
		console.log(helpMessage)
		return
	}

	const rawPath = positionals[0] ?? './'
	const dir = path.resolve(rawPath)

	const { output, hiddenPaths } = tree(dir, values)

	console.log(pupa(treeMessage, { output }))

	if (values.copy) {
		await clipboard.write(output)
		console.log('\n\nCopied to clipboard')
	}

	if (hiddenPaths.length > 0) {
		console.log(
			pc.gray(
				`\n\nSome paths are not showed because these paths are hidden, if you want to add it to tree add ${pc.blue('--hidden-locations')}`
			)
		)
	}
}

main()