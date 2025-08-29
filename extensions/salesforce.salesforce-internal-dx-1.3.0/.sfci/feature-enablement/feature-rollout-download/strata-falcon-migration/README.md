# Instructions to migrate your 1P Strata production branch pipelines to Falcon

1. Fork this repo
2. Add your org or repo name to the strata-falcon-migration/feature.yaml file

*Note:- The entries should be in sorted order*

   ```yaml
   disableGlobally: true
   list:
   - dva-stratafile-smoketests/test-repo: null  # To migrate a single repo
   - strata-grover-tests/(.*): null             # To migrate all repos in your org
   ```
   **Note**:- Please note that the org names are case sensitive.
3. Create a PR to this repo
4. Reachout to #sfci-strata-falcon-migration-support Slack channel to get your PR reviewed/merged.
