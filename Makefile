ARCHES := x86 arm
include node_modules/@start9labs/start-sdk/s9pk.mk

.PHONY: verify-screego
ingredients: verify-screego
verify-screego:
	python3 -I -B prepare.py
