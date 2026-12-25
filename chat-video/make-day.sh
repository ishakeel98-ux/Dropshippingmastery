#!/bin/bash
# usage: ./make-day.sh d27 yes giraffe boss question   -> renders the main video and three Shorts into out/
cd "$(dirname "$0")"; D=${1^^}
(node render.js scripts/$1-full.json wide && mv out/$1-full-wide.mp4 out/$D-FULL-$2.mp4) & 
(i=0; for n in "${@:3}"; do i=$((i+1)); node render.js scripts/$1-s$i.json short && mv out/$1-s$i-short.mp4 out/$D-Short$i-$n.mp4; done) & wait
ls -lh out/$D-*
