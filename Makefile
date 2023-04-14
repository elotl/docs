.PHONY: all run luna_versioned_docs nova_versioned_docs

PRODUCT_NAME := luna nova
LUNA_VERSIONS := v0.4.5 v0.4.4 v0.4.3 v0.4.0
NOVA_VERSIONS := v0.3.0

all: run luna_versioned_docs nova_versioned_docs

luna_versioned_docs:
	mkdir -p luna_versioned_docs
	for version in $(LUNA_VERSIONS); do \
		cd docbuild && \
		git fetch && git checkout refs/remotes/origin/luna-$$version && \
		rsync -av --exclude=".git*" --exclude="Makefile" --exclude=".gitignore" public-docs/luna/ ../luna_versioned_docs/version-$$version/ && \
		cd -; \
	done

nova_versioned_docs:
	mkdir -p nova_versioned_docs
	for version in $(NOVA_VERSIONS); do \
		cd docbuild && \
		git fetch && git checkout refs/remotes/origin/nova-$$version && \
		rsync -av --exclude=".git*" --exclude="Makefile" --exclude=".gitignore" public-docs/nova/ ../nova_versioned_docs/version-$$version/ && \
		cd -; \
	done

run:
	if [ ! -d "docbuild" ]; then \
		mkdir docbuild && \
		cd docbuild && \
		git clone git@github.com:elotl/multi-cloud.git . && \
		cp -R public-docs/docs ../docs && \
		cp -R public-docs/luna ../luna && \
		cp -R public-docs/nova ../nova && \
		cd -; \
	fi

verify_all: all
	MY_CONFIG_FILE=all.config.js npm run start

verify_release: all
	MY_CONFIG_FILE=docusaurus.config.js npm run start

release_build: all
	MY_CONFIG_FILE=docusaurus.config.js npm run build

clean_luna:
	rm -rf luna_versioned_docs && \
	rm -rf luna; \

clean_nova:
	rm -rf nova_versioned_docs && \
	rm -rf nova; \

clean_docbuild:
	rm -rf docbuild

clean_docs:
	rm -rf docs

clean: clean_luna clean_nova clean_docbuild clean_docs
