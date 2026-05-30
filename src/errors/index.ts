export class PathNotFound extends Error {
	path: string

	constructor(path: string) {
		super(`Path "${path}" does not exists`)
		this.name = 'PathNotFound'
		this.path = path
	}
}