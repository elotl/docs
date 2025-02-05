#!/bin/sh

set -ex

npm install

: \
	${REPODIR:=./repo}

setup_repository() {
	if [ ! -d "$REPODIR/$1" ]; then
		git clone "git@github.com:elotl/$1.git" "$REPODIR/$1"
	else
		(
			cd "$REPODIR/$1"
			git switch "$2"
			git fetch --all
			git reset --hard origin/"$2"
		)
	fi
}

setup_repository multi-cloud master
setup_repository nova main

readonly luna_versions=$(jq -r '.[]' luna_versions.json)
mkdir -p luna_versioned_docs
readonly luna_dir=$(realpath ./luna_versioned_docs)

(
	cd "$REPODIR/multi-cloud"
	for v in $luna_versions; do
		git checkout "refs/remotes/origin/luna-$v"
		rm -rf "$luna_dir/version-$v"
		cp -r public-docs/luna/ "$luna_dir/version-$v"
	done
)

readonly nova_versions=$(jq -r '.[]' nova_versions.json)
mkdir -p nova_versioned_docs
readonly nova_dir=$(realpath ./nova_versioned_docs)

for v in $nova_versions; do
	if [ $v = v1.0 ]; then
		(
			cd "$REPODIR/multi-cloud"
			git checkout "refs/tags/nova-$v"
			mkdir -p "$nova_dir/version-$v"
			cp -r public-docs/nova/* "$nova_dir/version-$v"
		)
	else
		(
			cd "$REPODIR/nova"
			git checkout "refs/remotes/origin/nova-$v"
			mkdir -p "$nova_dir/version-$v"
			cp -r docs/* "$nova_dir/version-$v/"
		)
	fi
done

env MY_CONFIG_FILE=docusaurus.config.js npm run build
