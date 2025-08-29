# Opt out of SFCI Structured Config Artifact Creation
   ```yaml
   disableGlobally: false
   list:
   - example_org/test-repo:   # To opt out a single repo
   - some_org/(.*):          # To opt out all repos in your org
   ```