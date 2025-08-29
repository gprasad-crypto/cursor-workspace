# CI(SFCI/Strata) feature rollout metadata

This repository contains metadata that helps CI to selectively `enable/disable/enforce` a feature for selective customers. The repo 
follow below conventions for structuring metadata
 * `{feature_name}/feature.yaml` to selectively enable a feature for a org/repo in pilot phase or diable a feature in GA phase.

## How to use
* feature.yaml file has basically 3 fields:
  - disableGlobally: <true/false> # If disableGlobally=true, then following list will act as allow list otherwise exception list
  - blockOnFailure: <true/false> # Flag `blockOnFailure` will decide whether your build will fail or not if the enforced feature flags your repository. It will be                        false when the feature is in warning mode.
  - list: # This is a map of org/repo [or instance names, depending upon the feature] which are allowed or exempted from a feature to run. This list will behave either as an allow list or exception list depending on the value of the field "disableGlobally".
* If you want to **enable** [when disableGlobally is true] or **disable** [when disableGlobally is false] a feature for you org/repo [or instance], please raise a PR against `{feature_name}/feature.yaml`. Add your org/repo [or instance name] in the "list" field.
* Please note that you can either provide full name of your org/repo or you can provide regular expression for your repo as well. In case your git repository name has a dot(".") in it, you can use "\\." to include the dot("."). For e.g. your repo names are "repo.one.test" and "repo.two.test", you can try this expression -> repo\\..*\\.test
* In case you want to **disable** an enforced feature for you org/repo
    * Get a GRC exception using the GRC [intake App](https://securityorg.force.com/iem/s/?tabset-59bd8=2) and add the info about the GRC exception in the "list", for e.g. https://git.soma.salesforce.com/sfci/feature-rollout/blob/f7b3907c25896864defc366ca315ee8a40836ed2/example/feature.yaml#L5
* Post on the [#hyperforce-dev-platform-support](https://salesforce-internal.slack.com/archives/CG2A365BK) slack channel to get the pull request reviewed and merged.

NOTE: The "list" field is basically acts as a map in case you want to provide some metadata along with your org/repo [or instance] name, hence you need to add a ":" after the org/repo [or instance] name. E.g https://git.soma.salesforce.com/sfci/feature-rollout/blob/f7b3907c25896864defc366ca315ee8a40836ed2/example/feature.yaml#L7

## Submitting a change to this PR

The author of the PR is expected to ensure that all PR checks on the PR are successful.  PR's without successful checks will be rejected.  You can run validaton script locally for change using the instructions below.

## What is the SLA on the PR approvals

Below feature PR/PR's are now auto-approved. Please reach-out to [HDPS Support slack channel](https://salesforce-internal.slack.com/archives/CG2A365BK) for any issues with auto-approval.
1. gav-validation/feature.yaml
2. python-packages/feature.yaml

For all other feature PR's, Please reach-out to [HDPS Support slack channel](https://salesforce-internal.slack.com/archives/CG2A365BK) for approval.

## How to run the validator script on Linux
* Install `python3`: `sudo apt install python3`
* Install `pip`: `sudo apt install python3-pip`
* Install validator dependencies: `pip install -r requirements.txt`
* Run the validator: `python3 validate_features.py validate_yaml_schema`

## How to execute the unit tests for the validator script in Linux
* Install `python3`: `sudo apt install python3`
* Install `pip`: `sudo apt install python3-pip`
* Install validator dependencies: `pip install -r requirements.txt`
* Run the unit tests: `python3 -m pytest`

## How to run the validator script with Docker (platform independant)
* Login to docker registry: `docker login docker.repo.local.sfdc.net`
* Start a Python container: `docker run -w /project -v $PWD:/project --rm -it docker.repo.local.sfdc.net/sfci/docker-images/sfdc_centos7_python3.9 /bin/bash`
* Install validator dependencies: `pip install -r requirements.txt`
* Run the validator: `python3 validate_features.py validate_yaml_schema`

## Status of feature available/enforced

* **CODEOWNERS**: In-Progress
* **[Credential Scanning](https://confluence.internal.salesforce.com/display/ZEN/About+Secrets+Scanning+by+the+Credential+Scanning+Service)**: Enforced
* **Container Scanning**: In-Progress
