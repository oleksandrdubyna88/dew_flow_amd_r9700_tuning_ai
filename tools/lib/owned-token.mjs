// This repository's test-leftovers token — the ONE file of the helper that names this repository.
//
// `owned.mjs`, `git.mjs` and `leftovers-sweep.mjs` beside it hold no token. They live in `tools/lib/` as product code, not as a test that
// makes a temp folder.
//
//   REPO_TOKEN  this repository's token: `[a-z0-9]{2,12}`, not of the owner grammar `^[uw][0-9]{1,10}$`
//   REPO_ROW    the description of the repository that goes with the token

export const REPO_TOKEN = "r9700";                          // the ONLY place this repository's token is written
export const REPO_ROW = "the R9700 vLLM tuning toolkit";    // names THIS repository
