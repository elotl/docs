.PHONY: all run luna_versioned_docs nova_versioned_docs

PRODUCT_NAME := luna nova
LUNA_VERSIONS := v0.4.5 v0.4.4 v0.4.3 v0.4.0
NOVA_VERSIONS := v0.3.0

all: run luna_versioned_docs nova_versioned_docs

luna_versioned_docs:
	mkdir -p luna_versioned_docs
	for version in $(LUNA_VERSIONS); do \
		cd docbuild && \
		git checkout luna-$$version && \
		git sparse-checkout set public-docs/luna/docs && \
		cp -R public-docs/luna/docs ../luna_versioned_docs/version-$$version && \
		cd -; \
	done

nova_versioned_docs:
	mkdir -p nova_versioned_docs
	for version in $(NOVA_VERSIONS); do \
		cd docbuild && \
		git checkout nova-$$version && \
		git sparse-checkout set public-docs/nova/docs && \
		cp -R public-docs/nova/docs ../nova_versioned_docs/version-$$version && \
		cd -; \
	done

run:
	if [ ! -d "docbuild" ]; then \
		mkdir docbuild && \
		git clone git@github.com:elotl/multi-cloud.git docbuild; \
	fi
