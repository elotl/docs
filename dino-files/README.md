# build.sh

This script "builds" the Docusaurus website and copies to docs.

# serve.sh

This script runs the Docusaurus system on your local browser so you can preview  the Documentation as you are working on it.

You must run `build.sh` before running `serve.sh` to copy the documentation that will be served.

# Luna version bump

Let’s say we release Luna 2.1, here’s what should happen

1. Add v2.1 in luna_versions.sh
2. Add 2.1 sidebar in `luna_versioned_sidebars`
3. Update `sidebarsLuna.js`
