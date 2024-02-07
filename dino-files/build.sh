#!/bin/sh

set -ex

npm install

: \
	${REPOSITORY:=./srctemp}
	
if [ ! -d "$REPOSITORY" ]
then
    git clone git@github.com:elotl/multi-cloud.git "$REPOSITORY"
else
	(cd "$REPOSITORY"; git checkout master; git fetch --all; git reset --hard origin/master)
fi

if [ -d "docs" ]; then
    rm -r "docs"
fi

cp -r "$REPOSITORY/public-docs/docs" .

readonly luna_versions=$(jq -r '.[]' luna_versions.json)
readonly nova_versions=$(jq -r '.[]' nova_versions.json)

mkdir -p luna_versioned_docs
mkdir -p nova_versioned_docs
# Get directories absolute path
readonly luna_dir=$(realpath ./luna_versioned_docs)
readonly nova_dir=$(realpath ./nova_versioned_docs)

(
    cd "$REPOSITORY"
    for v in $luna_versions
    do
        git checkout "refs/remotes/origin/luna-$v"
        cp -r public-docs/luna/ "$luna_dir/version-$v"
    done
    for v in $nova_versions
    do
        if [ $v = "v0.6.0" ]; then
          # we had to apply docs fixes on Nova v0.6.0 which are not present on nova-v0.6.0 tag, but there are present on this commit
          git checkout 6fab064f1825bdd750221598f477385b37c4ba9c
        # for v0.5 & v0.3.0 we use branches in the format nova-vX.Y.Z
        elif [ $v = "v0.5" ]; then
          git checkout "refs/remotes/origin/nova-$v"
        elif [ $v = "v0.3.0" ]; then
          git checkout "refs/remotes/origin/nova-$v"
        # for all new versions, we're using tags in the format nova-vX.Y.Z
        else
          git checkout "refs/tags/nova-$v"
        fi
        cp -r public-docs/nova/* "$nova_dir/version-$v"
    done
)

env MY_CONFIG_FILE=docusaurus.config.js npm run build
