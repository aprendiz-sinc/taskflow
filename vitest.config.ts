import { defineConfig } from 'vitest/config'
import tsconfigPaths from 'vite-tsconfig-paths'
import 'dotenv/config'

export default defineConfig({
    plugins: [tsconfigPaths()],
    test: {
        isolate: true,
        fileParallelism: false
    },
})