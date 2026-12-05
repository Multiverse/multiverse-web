/**
 * Workarounds for regressions in @sveltepress/vite 1.4+ and
 * @sveltepress/theme-default 8. Each one restores the pre-upgrade behaviour.
 * Remove a workaround once Sveltepress fixes the issue upstream.
 */

/**
 * @typedef {object} MdastNode
 * @property {string} type
 * @property {MdastNode[]} [children]
 * @property {string} [url]
 * @property {string | null} [alt]
 * @property {string | null} [title]
 * @property {unknown} [position]
 */

/**
 * Escapes a value for an HTML attribute in a Svelte template. `{` and `}` are
 * escaped too, because Svelte would otherwise read them as an expression.
 * @param {string} value
 * @returns {string}
 */
function escapeAttribute(value) {
	return value
		.replace(/&/g, '&amp;')
		.replace(/"/g, '&quot;')
		.replace(/</g, '&lt;')
		.replace(/{/g, '&#123;')
		.replace(/}/g, '&#125;')
}

/**
 * @param {MdastNode} image
 * @returns {MdastNode & { value: string }}
 */
function toImgHtml(image) {
	const attributes = [
		`src="${escapeAttribute(image.url ?? '')}"`,
		`alt="${escapeAttribute(image.alt ?? '')}"`,
	]
	if (image.title) attributes.push(`title="${escapeAttribute(image.title)}"`)
	return { type: 'html', value: `<img ${attributes.join(' ')} />`, position: image.position }
}

/**
 * Remark plugin that renders markdown images as plain `<img>` tags.
 *
 * @sveltepress/vite 1.4+ rewrites every markdown image as `<enhanced:img>`.
 * enhanced-img only handles images imported relative to the page, so the site's
 * images (files in static/ and remote badges) were rendered as nothing.
 * Sveltepress runs user remark plugins before its own image handling, so the
 * images are already plain HTML by the time it looks for them.
 *
 * @returns {(tree: MdastNode) => void}
 */
export function plainMarkdownImages() {
	/** @param {MdastNode} node */
	const walk = (node) => {
		node.children?.forEach((child, index, children) => {
			if (child.type === 'image') children[index] = toImgHtml(child)
			else walk(child)
		})
	}
	return walk
}

/**
 * Vite plugin that fixes the sidebar highlighting every link in a section.
 *
 * @sveltepress/theme-default 8 marks a sidebar link active when the link starts
 * with the current route, so on /core/ every /core/... link was highlighted.
 * This removes that prefix match from the theme's `isLinkActive` helper. The
 * helper then compares exact routes, as theme 7 did. If the theme's code
 * changes, the plugin leaves it untouched and warns, so this can be re-checked.
 *
 * @returns {import('vite').Plugin}
 */
export function fixSidebarActiveLink() {
	const target = '/@sveltepress/theme-default/dist/components/utils.js'
	const prefixMatch =
		' || (link === null || link === void 0 ? void 0 : link.startsWith("".concat(normalizedRouteId, "/")))'

	return {
		name: 'multiverse:fix-sidebar-active-link',
		enforce: 'pre',
		transform(code, id) {
			if (!id.replaceAll('\\', '/').split('?')[0].endsWith(target)) return
			if (!code.includes(prefixMatch)) {
				this.warn(
					'isLinkActive in @sveltepress/theme-default has changed. Check whether fixSidebarActiveLink in config/sveltepress-workarounds.js is still needed.',
				)
				return
			}
			// Removes part of one line, so the existing line mappings still hold.
			return { code: code.replace(prefixMatch, ''), map: null }
		},
	}
}
