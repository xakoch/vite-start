import { defineConfig } from 'vite'
import { resolve } from 'path'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { readFileSync } from 'fs'
import yaml from 'js-yaml'

// Load YAML data
const loadYamlData = () => {
	try {
		const yamlFile = readFileSync(resolve(__dirname, 'src/templates/data/testimonials.yml'), 'utf8')
		return yaml.load(yamlFile)
	} catch (e) {
		return { testimonials: [] }
	}
}

// Load partial HTML files
const loadPartial = (name) => {
	try {
		return readFileSync(resolve(__dirname, `src/templates/partials/${name}.html`), 'utf8')
	} catch (e) {
		return ''
	}
}

const yamlData = loadYamlData()

// Render testimonials HTML from YAML data
const renderTestimonials = () => {
	const testimonials = yamlData.testimonials || []
	return testimonials.map(testimonial => `
					<div class="reviews__card">
						<div class="reviews__rating"></div>
						<p class="reviews__content">"${testimonial.content}"</p>
						<div class="reviews__author">
							<div class="reviews__author-info">
								<div class="reviews__author-name">${testimonial.name}</div>
								<div class="reviews__author-position">${testimonial.position}</div>
							</div>
						</div>
					</div>`).join('\n')
}

export default defineConfig({
	root: 'src',

	build: {
		outDir: '../dist',
		emptyOutDir: true,
		rollupOptions: {
			input: {
				main: resolve(__dirname, 'src/index.html'),
				home: resolve(__dirname, 'src/home.html'),
			}
		}
	},

	server: {
		port: 3000,
		open: true
	},

	css: {
		preprocessorOptions: {
			sass: {
				api: 'modern-compiler'
			}
		},
		devSourcemap: true
	},

	plugins: [
		{
			name: 'html-transform',
			transformIndexHtml: {
				order: 'pre',
				handler(html) {
					// Replace all {{> partialName}} with partial content
					html = html.replace(/\{\{>\s*([a-zA-Z0-9_-]+)\s*\}\}/g, (match, partialName) => {
						return loadPartial(partialName)
					})

					// Replace {{currentYear}} with current year
					html = html.replace(/\{\{currentYear\}\}/g, new Date().getFullYear())

					// Replace testimonials loop with rendered HTML
					const testimonialsPattern = /<% for \(let i = 0; i < testimonials\.length; i\+\+\) \{ %>[\s\S]*?<% } %>/g
					html = html.replace(testimonialsPattern, renderTestimonials())

					return html
				}
			}
		},

		viteStaticCopy({
			targets: [
				{
					src: 'assets/fonts/*',
					dest: 'assets/fonts'
				},
				{
					src: 'assets/img/*',
					dest: 'assets/img'
				}
			]
		})
	],

	resolve: {
		alias: {
			'@': resolve(__dirname, 'src'),
			'@sass': resolve(__dirname, 'src/assets/sass'),
			'@js': resolve(__dirname, 'src/assets/js'),
			'@img': resolve(__dirname, 'src/assets/img')
		}
	}
})
