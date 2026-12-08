#!/bin/zsh
# Makes one page per project so addresses read floracao.work/cuedkit instead of project.html?p=cuedkit.
# Each <slug>.html is a copy of project.html. Also makes each private version in window.EDITIONS
# (e.g. floracao.work/admission/): a folder with its own homepage, About and project pages.
# Re-run after adding/renaming a project, editing EDITIONS, or editing index/project/about.html:
#   zsh scripts/project-pages.sh

cd "${0:A:h}/.." || exit 1
slugs=($(node -e "global.window={};require('./js/content.js');console.log(window.PROJECTS.map(p=>p.slug).join(' '))"))
for s in $slugs; do
  case $s in index|about|project) echo "skipping reserved name: $s"; continue;; esac
  cp project.html "$s.html"
done
echo "made ${#slugs} project pages"

# Private versions: same pages, plus <base href="/"> so css/js/assets load from the site root,
# a note asking search engines to leave them out, and data-edition so site.js keeps links inside.
editions=($(node -e "global.window={};require('./js/content.js');console.log(Object.keys(window.EDITIONS||{}).join(' '))"))
for e in $editions; do
  # the folder is rebuilt from scratch, so never let a version share a name with a real folder or page
  if [[ ! $e =~ ^[a-z0-9-]+$ ]] || (( ${slugs[(Ie)$e]} )) || [[ -e $e && ! -f $e/index.html ]] || [[ $e == (assets|css|js|scripts|lab|homepage-thumbnails|index|about|project) ]]; then
    echo "skipping version with a reserved or odd name: $e"; continue
  fi
  shown=($(node -e "global.window={};require('./js/content.js');const e=window.EDITIONS['$e'];console.log((e.projects||window.PROJECTS.map(p=>p.slug)).join(' '))"))
  rm -rf "$e" && mkdir -p "$e"
  page() { # page <source.html> <output.html>
    sed -e 's|<meta charset="utf-8">|<meta charset="utf-8">\
  <base href="/">\
  <meta name="robots" content="noindex, nofollow">|' \
        -e "s|<body data-page=\"\([a-z]*\)\">|<body data-page=\"\1\" data-edition=\"$e\">|" "$1" > "$2"
  }
  page index.html "$e/index.html"
  page about.html "$e/about.html"
  for s in $shown; do page project.html "$e/$s.html"; done
  echo "made /$e/ with ${#shown} projects"
done
