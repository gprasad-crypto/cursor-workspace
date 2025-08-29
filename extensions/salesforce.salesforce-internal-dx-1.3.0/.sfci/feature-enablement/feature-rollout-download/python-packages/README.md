# Python Pipeline Onboarding
This is the recommended way to store and retrieve first party python packages. Please follow the instructions below to add and consume packages.

## Prerequisites
- Internal package names must begin with `sfdc-` or `sfdc_`
- Packages must be onboarded here before publishing
- At the time of publishing, all packages must live in a `dist` directory at the root of your workspace
- This pipeline is available in SFCI Managed V2. Please review [this](https://confluence.internal.salesforce.com/display/public/ZEN/Python) page to learn more about SFCI Managed V2 Python Pipeline and to see how to edit your `.strata.yml` file to be able to publish your python packages.
