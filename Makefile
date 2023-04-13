.PHONY: run start clean

run:
	if [ ! -d "temp" ]; then \
		git clone -b dino-files git@github.com:elotl/docs.git temp && \
		cd temp && \
		rm Makefile && \
		rm README.md && \
		cp -R . .. && \
		cd .. && \
		rm *version* && \
		npm install && \
	fi

start: run
	MY_CONFIG_FILE=devtest.config.js npm run start

clean:
	rm -rf temp
