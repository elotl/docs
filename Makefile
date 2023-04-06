.PHONY: all luna_versioned_docs nova_versioned_docs

product_name = luna nova
luna_versions = v0.4.5 v0.4.4 v0.4.3 v0.4.0
nova_versions = v0.3.0

all: getmulti luna_versioned_docs nova_versioned_docs masterdocs

getmulti:
	if [ ! -d "multi-cloud-sparse" ]; then \
		git init multi-cloud-sparse && \
		cd multi-cloud-sparse && \
		git remote add origin git@github.com:elotl/multi-cloud.git && \
		git config core.sparseCheckout true && \
		echo "/*" > .git/info/sparse-checkout && \
		git fetch --tags && \
		git pull origin master; \
	fi

luna_versioned_docs:
	mkdir -p luna_versioned_docs
	for version in $(luna_versions); do \
		cd multi-cloud-sparse; \
		git checkout tags/luna-$$version; \
		git sparse-checkout set public-docs/luna/docs; \
		cp -r public-docs/luna/docs ../luna_versioned_docs/version-$$version; \
		cd -; \
	done

nova_versioned_docs:
	mkdir -p nova_versioned_docs
	for version in $(nova_versions); do \
		cd multi-cloud-sparse; \
		git checkout tags/nova-$$version; \
		git sparse-checkout set public-docs/nova/docs; \
		cp -r public-docs/nova/docs ../nova_versioned_docs/version-$$version; \
		cd -; \
	done

masterdocs:
	mkdir -p docs
	cd multi-cloud-sparse; \
	git checkout master; \
	git sparse-checkout set public-docs/; \
	cp -r public-docs/docs ../; \
	cd -; \