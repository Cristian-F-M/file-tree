import fs from 'node:fs'
import Path from 'node:path'
import { defaultFileTreeOptions } from '@/constants'
import { PathNotFound } from '@/errors'
import type { FileTreeOptions } from '@/types/file-tree'
import { getIsHiddenLocation } from '@/utils'

interface GenerateTreeOptions {
	depth: number
	index: number
	count: number
	prefix: string
}

const defaultOptions: GenerateTreeOptions = {
	depth: 0,
	index: 0,
	count: 1,
	prefix: ''
}

/**
 * Generates a visual tree structure for a specified directory.
 *
 * @example
 * // Basic usage
 * generateTree('src');
 *
 * @example
 * // Usage with custom options
 * generateTree('src', { icons: true, exclude: ['node_modules', 'dist'] });
 *
 * @param {string} p - The path of the directory to scan.
 * @param {FileTreeOptions} [options] - Configuration options for the tree output.
 * @returns {string} The formatted file tree structure as a string.
 */
export default function tree(
	p?: string,
	options: Partial<FileTreeOptions> = {}
): { output: string; hiddenPaths: string[] } {
	const {
		icons,
		'hidden-locations': hiddenLocation,
		exclude
	} = {
		...defaultFileTreeOptions,
		...options
	}

	p ??= './'

	const dir = Path.resolve(p)
	const hiddenPaths: string[] = []

	if (!fs.existsSync(dir)) throw new PathNotFound(dir)

	const walk = (p: string, options: Partial<GenerateTreeOptions> = {}) => {
		const location = Path.resolve(p)
		const basename = Path.basename(location)
		const opts = { ...defaultOptions, ...options }

		if (!hiddenLocation && getIsHiddenLocation(basename)) {
			hiddenPaths.push(location)
			return ''
		}
		if (['node_modules', ...exclude].includes(basename)) return ''

		let stats: fs.Stats

		try {
			stats = fs.statSync(location)
		} catch {
			return ''
		}

		const isLast = opts.index === opts.count - 1
		const connector = isLast ? '└──' : '├──'

		if (stats.isFile()) {
			return `${opts.prefix}${connector}${icons ? '📄' : ''} ${basename}\n`
		}

		let output = ''

		if (opts.depth !== 0) output += `${opts.prefix}${connector}`

		output += `${icons ? '📁 ' : ''}${opts.depth === 0 ? '' : ' '}${basename}/\n`

		const files = fs.readdirSync(location)

		files.sort((a, b) => {
			const aIsDir = fs.statSync(Path.join(location, a)).isDirectory()
			const bIsDir = fs.statSync(Path.join(location, b)).isDirectory()

			if (aIsDir !== bIsDir) return aIsDir ? -1 : 1

			return a.localeCompare(b)
		})

		const nextPrefix =
			opts.depth === 0 ? '' : opts.prefix + (isLast ? '    ' : '│    ')

		files.forEach((file, index) => {
			output += walk(Path.join(location, file), {
				depth: opts.depth + 1,
				index,
				count: files.length,
				prefix: nextPrefix
			})
		})

		return output
	}

	return { output: walk(Path.resolve(p)), hiddenPaths }
}

export { PathNotFound }