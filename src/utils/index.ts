import Path from 'node:path'
import fswin from 'fswin'

export function getIsHiddenLocation(path: string) {
	if (process.platform !== 'win32') return Path.basename(path).startsWith('.')

	const attributes = fswin.getAttributesSync(path)
	return attributes ? attributes.IS_HIDDEN : false
}