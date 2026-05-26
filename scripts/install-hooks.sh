#!/bin/sh
# Installs the project's git hooks into .git/hooks/.
# Run once after cloning: ./scripts/install-hooks.sh

set -e

REPO_ROOT="$(git rev-parse --show-toplevel)"
HOOKS_SRC="$REPO_ROOT/scripts/git-hooks"
HOOKS_DST="$REPO_ROOT/.git/hooks"

echo "[install-hooks] Installing git hooks from $HOOKS_SRC → $HOOKS_DST"

for hook in "$HOOKS_SRC"/*; do
  name="$(basename "$hook")"
  target="$HOOKS_DST/$name"

  if [ -e "$target" ] && [ ! -L "$target" ]; then
    echo "[install-hooks] WARNING: $target already exists and is not a symlink — skipping. Back it up and re-run if you want to replace it."
    continue
  fi

  ln -sf "$hook" "$target"
  chmod +x "$hook"
  echo "[install-hooks] ✓ Installed: .git/hooks/$name"
done

echo "[install-hooks] Done. All hooks installed."
