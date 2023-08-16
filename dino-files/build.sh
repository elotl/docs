#!/bin/sh

set -ex

npm install

: \
	${REPOSITORY:=./srctemp}
	
if [ ! -d "$REPOSITORY" ]
then
    git clone git@github.com:elotl/multi-cloud.git "$REPOSITORY"
else
	(cd "$REPOSITORY"; git fetch; git reset --hard)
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
        git fetch
        git checkout "refs/remotes/origin/luna-$v"
        cp -r public-docs/luna/ "$luna_dir/version-$v"
    done
    for v in $nova_versions
    do
        git fetch
        git checkout "refs/remotes/origin/nova-$v"
        # we had to apply docs fixes (in this repo) on Nova v0.6.0 which are not present on nova-v0.6.0
        if [ $v = "v0.6.0" ]
        then
          continue
        fi
        cp -r public-docs/nova/ "$nova_dir/version-$v"
    done
)

env MY_CONFIG_FILE=docusaurus.config.js npm run build
