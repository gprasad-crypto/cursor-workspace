# Opt out for SFCI Structured Config Multiple Production Git Branch
   ```yaml
   disableGlobally: false
   list:
   - example_org/test-repo: null  # To opt out a single repo
   - some_org/(.*): null          # To opt out all repos in your org
   ```
