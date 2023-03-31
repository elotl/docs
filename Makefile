.PHONY: all

product_name = luna nova
luna_versions = v0.4.5 v0.4.4 v0.4.3 v0.4.0
nova_versions = v0.3.0

all: luna_versioned_docs nova_versioned_docs

luna_versioned_docs:
	mkdir -p luna_versioned_docs
	for version in $(luna_versions); do \
		cd ../multi-cloud; \
		git checkout tags/luna-$$version; \
		git sparse-checkout set public-docs/luna/docs; \
		cp -r public-docs/luna/docs ../documentation/luna_versioned_docs/version-$$version; \
		cd -; \
	done

nova_versioned_docs:
	mkdir -p nova_versioned_docs
	for version in $(nova_versions); do \
		cd ../multi-cloud; \
		git checkout tags/nova-$$version; \
		git sparse-checkout set public-docs/luna/docs; \
		cp -r public-docs/nova/docs ../documentation/nova_versioned_docs/version-$$version; \
		cd -; \
	done
