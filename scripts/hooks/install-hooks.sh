#!/usr/bin/env bash
# Copies the shared hooks in scripts/hooks/ into .git/hooks/.
# Run once per clone, before the first commit.
set -e
root=$(git rev-parse --show-toplevel)
for hook in "$root"/scripts/hooks/*; do
  name=$(basename "$hook")
  [ "$name" = "install-hooks.sh" ] && continue
  cp "$hook" "$root/.git/hooks/$name"
  chmod +x "$root/.git/hooks/$name"
  echo "installed .git/hooks/$name"
done
echo "done. .git/hooks/pre-commit is left untouched."
