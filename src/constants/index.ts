import type { FileTreeOptions } from '@/types/file-tree'

export const defaultFileTreeOptions = {
	copy: true,
	icons: false,
	'hidden-locations': false,
	exclude: []
} satisfies FileTreeOptions