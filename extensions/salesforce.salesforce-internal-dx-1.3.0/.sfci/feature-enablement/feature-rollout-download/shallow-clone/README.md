# shallow-clone

This feature file is used to enable shallow clone at the org level with a depth of 1000. This feature file is checked as part of dva-pipelines [here](https://git.soma.salesforce.com/monitoring/dva-pipelines/blob/0c46d8e10a07d82a33c0d22991135570dc2bf33b/src/main/groovy/com/salesforce/dva/pipeline/generator/stratafile/StratafileGitOrgCreator.groovy#L439-L441).

This is also used in [sfci-yaml-recognizer](https://git.soma.salesforce.com/sfci/sfci-yaml-recognizer) for checking out source code on Worker Nodes.