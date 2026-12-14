#!/bin/sh

set -ex

npm install

: \
	${REPODIR:=./repo}

# setup_repository <clone URL> <directory under $REPODIR> <branch>
setup_repository() {
	if [ ! -d "$REPODIR/$2" ]; then
		git clone "$1" "$REPODIR/$2"
	else
		(
			cd "$REPODIR/$2"
			git switch "$3"
			git fetch --all --tags
			git reset --hard origin/"$3"
		)
	fi
}

setup_repository git@github.com:elotl/multi-cloud.git multi-cloud master
setup_repository git@github.com:elotl/nova.git nova main
setup_repository https://github.com/elotl-luna/elotl-luna.git elotl-luna main
setup_repository https://github.com/elotl-nova/elotl-nova.git elotl-nova main

readonly luna_versions=$(jq -r '.[]' luna_versions.json)
mkdir -p luna_versioned_docs
readonly luna_dir=$(realpath ./luna_versioned_docs)

# Luna 1.6 and earlier come from the luna-vX.Y release branches in
# elotl/multi-cloud. Luna 1.7 and later come from elotl-luna/elotl-luna, which
# has no release branches: use the newest luna-vX.Y.Z release tag (release
# candidates such as luna-v1.7.0-rc.1 are skipped).
for v in $luna_versions; do
	rm -rf "$luna_dir/version-$v"
	if git -C "$REPODIR/multi-cloud" rev-parse -q --verify "refs/remotes/origin/luna-$v" >/dev/null; then
		(
			cd "$REPODIR/multi-cloud"
			git checkout "refs/remotes/origin/luna-$v"
			cp -r public-docs/luna/ "$luna_dir/version-$v"
		)
	else
		tag=$(git -C "$REPODIR/elotl-luna" tag -l --sort=-v:refname "luna-$v.*" | grep -E "^luna-$v\.[0-9]+\$" | head -n 1 || true)
		if [ -z "$tag" ]; then
			echo "No release tag luna-$v.<patch> in elotl-luna/elotl-luna" >&2
			exit 1
		fi
		(
			cd "$REPODIR/elotl-luna"
			git checkout "refs/tags/$tag"
			cp -r public-docs/luna/ "$luna_dir/version-$v"
		)
	fi
done

readonly nova_versions=$(jq -r '.[]' nova_versions.json)
mkdir -p nova_versioned_docs
readonly nova_dir=$(realpath ./nova_versioned_docs)

# Nova 1.0 comes from elotl/multi-cloud; Nova 1.1 to 1.5 from the nova-vX.Y
# release branches in elotl/nova. Nova 1.6 and later come from
# elotl-nova/elotl-nova, which has no release branches: use the newest
# nova-vX.Y.Z release tag (release candidates such as nova-v1.6.0-rc1 are
# skipped).
for v in $nova_versions; do
	if [ $v = v1.0 ]; then
		(
			cd "$REPODIR/multi-cloud"
			git checkout "refs/tags/nova-$v"
			mkdir -p "$nova_dir/version-$v"
			cp -r public-docs/nova/* "$nova_dir/version-$v"
		)
	elif git -C "$REPODIR/nova" rev-parse -q --verify "refs/remotes/origin/nova-$v" >/dev/null; then
		(
			cd "$REPODIR/nova"
			git checkout "refs/remotes/origin/nova-$v"
			mkdir -p "$nova_dir/version-$v"
			cp -r docs/* "$nova_dir/version-$v/"
		)
	else
		tag=$(git -C "$REPODIR/elotl-nova" tag -l --sort=-v:refname "nova-$v.*" | grep -E "^nova-$v\.[0-9]+\$" | head -n 1 || true)
		if [ -z "$tag" ]; then
			echo "No release tag nova-$v.<patch> in elotl-nova/elotl-nova" >&2
			exit 1
		fi
		(
			cd "$REPODIR/elotl-nova"
			git checkout "refs/tags/$tag"
			rm -rf "$nova_dir/version-$v"
			mkdir -p "$nova_dir/version-$v"
			cp -r docs/* "$nova_dir/version-$v/"
			# The novactl help text in the docs is only regenerated now and then, so
			# set its --image-tag default to the release these docs are built from.
			find "$nova_dir/version-$v" -name '*.md' -exec sed -E -i.bak \
				"/--image-tag /s/\(default \"v[0-9]+\.[0-9]+\.[0-9]+\"\)/(default \"${tag#nova-}\")/" {} +
			find "$nova_dir/version-$v" -name '*.md.bak' -exec rm {} +
		)
	fi
done

env MY_CONFIG_FILE=docusaurus.config.js npm run build
