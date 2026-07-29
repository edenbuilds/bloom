# Bootstrap into a brand-new GitHub repo

This tree is a standalone **agentloop** plugin extract (harness + craft + Finding-Unknowns + amber landing).

## Option A — new empty repo you create

1. Create a new empty public repo (any name), e.g. `https://github.com/edenbuilds/agentloop`
2. Grant the **Cursor** GitHub App write access to that repo (or All repositories)
3. Push:

```bash
tar xzf agentloop-plugin.tar.gz
cd agentloop
git init -b main
git add -A && git commit -m "feat: initial agentloop release"
git remote add origin https://github.com/edenbuilds/<NEW_REPO>.git
git push -u origin main
```

## Option B — from this bloom extract branch

```bash
git clone --single-branch -b cursor/agentloop-extract-fe9c https://github.com/edenbuilds/bloom.git agentloop
cd agentloop
git remote set-url origin https://github.com/edenbuilds/<NEW_REPO>.git
git push -u origin main
```
