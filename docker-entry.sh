#!/bin/bash

# Jekyll copies filenames containing Unicode characters. Ruby treats filesystem
# paths as ASCII-8BIT under the default C locale, which makes those paths fail
# while Jekyll converts them to UTF-8.
export LANG=C.UTF-8
export LC_ALL=C.UTF-8

bundle install
bundle exec jekyll serve --force_polling -H 0.0.0.0 -P 4000
