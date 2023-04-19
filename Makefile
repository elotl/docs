.PHONY: all run luna_versioned_docs nova_versioned_docs

PRODUCT_NAME := luna nova
# Define the variables that will be populated with the values from the JSON files
LUNA_VERSIONS :=
NOVA_VERSIONS :=

# Define the paths to the JSON files
LUNA_JSON := luna_versions.json
NOVA_JSON := nova_versions.json

# Define the jq command that will extract the values from the JSON files
LUNA_JSON_PARSER := jq -r '.[]' $(LUNA_JSON)
NOVA_JSON_PARSER := jq -r '.[]' $(NOVA_JSON)

# Define the Make target that will populate the LUNA_VERSIONS and NOVA_VERSIONS variables
populate-vars:
    $(eval HAS_JQ := $(shell command -v jq 2> /dev/null))
    ifeq ($(HAS_JQ),)
        $(error "jq is not installed on your system. This target requires jq.")
    else
        $(eval LUNA_VERSIONS := $(shell $(LUNA_JSON_PARSER) | sed -E 's/^luna-//'))
        $(eval NOVA_VERSIONS := $(shell $(NOVA_JSON_PARSER) | sed -E 's/^nova-//'))
    endif

# Define a dummy target to show the contents of the LUNA_VERSIONS and NOVA_VERSIONS variables
show-vars:
    @echo "LUNA_VERSIONS: $(LUNA_VERSIONS)"
    @echo "NOVA_VERSIONS: $(NOVA_VERSIONS)"


all: populate-vars run luna_versioned_docs nova_versioned_docs show-vars

luna_versioned_docs:
	mkdir -p luna_versioned_docs
	for version in $(LUNA_VERSIONS); do \
		cd srctemp && \
		git fetch && git checkout refs/remotes/origin/luna-$$version && \
		rsync -av --exclude=".git*" --exclude="Makefile" --exclude=".gitignore" public-docs/luna/ ../luna_versioned_docs/version-$$version/ && \
		cd -; \
	done

nova_versioned_docs:
	mkdir -p nova_versioned_docs
	for version in $(NOVA_VERSIONS); do \
		cd srctemp && \
		git fetch && git checkout refs/remotes/origin/nova-$$version && \
		rsync -av --exclude=".git*" --exclude="Makefile" --exclude=".gitignore" public-docs/nova/ ../nova_versioned_docs/version-$$version/ && \
		cd -; \
	done

run:
	if [ ! -d "srctemp" ]; then \
		mkdir srctemp && \
		cd srctemp && \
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

clean_srctemp:
	rm -rf srctemp

clean_docs:
	rm -rf docs && \
	rm -rf .docusaurus

clean: clean_luna clean_nova clean_srctemp clean_docs
