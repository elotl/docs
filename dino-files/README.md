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

Luna 1.7 and later are released from
[elotl-luna/elotl-luna](https://github.com/elotl-luna/elotl-luna), which has no
release branches. `build.sh` takes each version's docs from its newest release
tag (for v2.1, the highest `luna-v2.1.<patch>`; release candidates are
skipped), so tag the release before building. Luna 1.6 and earlier still come
from the `luna-vX.Y` branches in elotl/multi-cloud.

# Nova version bump

Nova 1.6 and later are released from
[elotl-nova/elotl-nova](https://github.com/elotl-nova/elotl-nova), which has no
release branches. `build.sh` takes each version's docs from its newest release
tag (for v1.6, the highest `nova-v1.6.<patch>`; release candidates are
skipped), so tag the release before building, then add the version to
`nova_versions.json` (with its sidebar in `nova_versioned_sidebars`). It also
sets the `--image-tag` default shown in the novactl help text to that tag's
version, so a patch release needs only a rebuild. Nova 1.1
to 1.5 still come from the `nova-vX.Y` branches in elotl/nova, and Nova 1.0
from elotl/multi-cloud.
