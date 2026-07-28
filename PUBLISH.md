# Publish `edenbuilds/godmode` (one command)

This cloud agent can only write to `edenbuilds/bloom` (GitHub App selected-repo scope). The full GODMODE product lives on branch `cursor/godmode-repo-a5cc` and release [`godmode-v0.1.0`](https://github.com/edenbuilds/bloom/releases/tag/godmode-v0.1.0).

## Create the fresh repo under edenbuilds

On any machine where you are logged into GitHub as **edenbuilds**:

```bash
curl -L https://github.com/edenbuilds/bloom/releases/download/godmode-v0.1.0/godmode.zip -o godmode.zip
unzip godmode.zip && cd godmode
./scripts/publish.sh
```

That creates **https://github.com/edenbuilds/godmode**, pushes `main`, and sets topics.

### Or from this branch

```bash
git clone --single-branch --branch cursor/godmode-repo-a5cc https://github.com/edenbuilds/bloom.git godmode
cd godmode
./scripts/publish.sh
```

After it exists, grant the Cursor GitHub App access to `godmode` if you want cloud agents to iterate on it.
