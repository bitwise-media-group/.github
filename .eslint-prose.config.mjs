// Copyright 2026 BitWise Media Group Ltd
// SPDX-License-Identifier: MIT
//
// Repo-local prose lint config: extends the toolchain house rules
// (.mise/.eslint-prose.config.mjs) rather than copying them, so house rule
// changes still flow in; prose.sh prefers this file over the house one.
// Only the deltas below are repo-specific.
import house from "./.mise/.eslint-prose.config.mjs";

export default [
  ...house,
  // The org and profile READMEs centre a logo, title and project cards with
  // inline HTML by design.
  {
    files: ["README.md", "profile/README.md"],
    rules: {
      "markdown/no-html": ["error", { allowed: ["a", "h1", "img", "p"] }],
    },
  },
];
