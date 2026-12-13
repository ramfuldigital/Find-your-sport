# SportMatch

Independent UK Sport, Team GB and ParalympicsGB application concept. No official association. Illustrative AI imagery. All quiz answers are held in browser memory. The club search opens Google Maps with the fields described in How it works.

The static site lives in public/. Test with (cd public && node ../test.cjs). Run node build.mjs from the repository root to bundle the public files into worker.mjs for Cloudflare Workers. No dependencies required. Deploy the ES module to sportmatch-dev on the jackramful workers.dev subdomain. No secrets or database bindings required.

Development preview https://sportmatch-dev.jackramful.workers.dev/
