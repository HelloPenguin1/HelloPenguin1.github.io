# CV

The site links to `CV.pdf` in the repository root. This folder holds its source.

- `cv.tex` has the content: education, research, projects and skills.
- `cvstyle.sty` has the layout, fonts and the commands `cv.tex` uses, such as `\entry`, `\project`, `\points` and `\skill`.

## Updating the CV

1. Edit `cv.tex`.
2. Run `./build.sh` from this folder. It compiles with XeLaTeX, replaces `../CV.pdf` and deletes the build files.
3. Commit `cv.tex` and `CV.pdf` together.

The build needs XeLaTeX (MacTeX or TeX Live) and the Charter font, which ships with macOS and TeX Live.

## Adding entries

A research or education entry takes four arguments: title, subtitle, date and a right-aligned note.

```tex
\entry{Title}{Subtitle}{2026}{\href{https://github.com/...}{GitHub}}
\begin{points}
  \item One result, with a number where there is one.
\end{points}
```

A project takes a name, a link and a date.

```tex
\project{Name}{\href{https://github.com/...}{GitHub}}{2026}
```
