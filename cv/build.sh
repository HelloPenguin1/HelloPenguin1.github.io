#!/bin/sh
# Builds cv.tex and writes the result to ../CV.pdf, which the site links to.
# Needs XeLaTeX and the Charter font.
set -e
cd "$(dirname "$0")"
xelatex -interaction=nonstopmode -halt-on-error cv.tex > /dev/null
mv cv.pdf ../CV.pdf
rm -f cv.aux cv.log cv.out
echo "Wrote CV.pdf"
