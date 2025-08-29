# skip-github-age-ref-config

This feature file is used to skip creating Github Age Ref Config from Strata Org Creator job. This is required when orgs have private or internal repos and allow forking of it to user accounts.
This is done as a workaround for this open issue: https://github.com/jenkinsci/scm-filter-aged-refs-plugin/issues/35 This list need to be removed once this bug is fixed.
## To Do
This feature file is checked as part of dva-pipelines [here](https://git.soma.salesforce.com/monitoring/dva-pipelines/blob/aff41cf5a689910dcf555ff847916fc5a88ef267/src/main/groovy/com/salesforce/dva/pipeline/generator/stratafile/StratafileGitOrgCreator.groovy#L428-L430).
