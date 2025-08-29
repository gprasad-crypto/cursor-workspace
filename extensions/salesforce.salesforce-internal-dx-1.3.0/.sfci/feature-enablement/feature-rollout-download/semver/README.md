### SFCI Semantic Versioning Exclusion List

This directory contains the list of orgs & repos that are **excluded** from [standardized semantic versioning](https://salesforce.quip.com/Y2ZqAuap5lrf) for container artifacts.

#### What does this mean?

- By default, SFCI Managed will automatically generate and enforce semantic version numbers for Docker images and other build artifacts.
- If your org or repo is listed in `feature.yaml` here, SFCI will **not** enforce automatic semantic versioning for your artifacts.  
  This is typically used for repos that require custom or manifest-driven versioning (e.g., using git tags or a manifest file to control versions).

#### When should I add my repo here?

- If SFCI automatic versioning is interfering with your custom versioning process, or you have a special use case (such as artifact replication or strict version control), you may request to opt out by adding your repo to this list.
- Opting out is generally reserved for repos with a strong need for custom versioning. The SFCI team may ask for justification before approving your PR.

#### How do I opt out?

1. Add your org/repo to the `list` in `feature.yaml` in this directory.
2. Open a PR with your change and explain your use case in the PR description.
3. Notify the SFCI team in the [HDPS Support slack channel](https://salesforce-internal.slack.com/archives/CG2A365BK) to review and approve your PR.
4. Once approved and merged, SFCI will stop enforcing automatic semantic versioning for your repo.

#### How do I opt back in?

- Remove your repo from `feature.yaml` and notify the SFCI team.

#### Need help?

- For questions or to request approval, reach out in the [#sfci-strata-dev](https://salesforce.enterprise.slack.com/archives/C029A800ACT) or [#hyperforce-dev-platform-support](https://salesforce-internal.slack.com/archives/CG2A365BK) Slack channels.
