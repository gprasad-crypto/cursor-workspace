This configuration controls scanning for pipeline hardcoded artifact references in pipeline templates.

To meet PF compliance requirements, it's restricted to hard code artifact details in pipeline templates and this will not guarantee testing evidence. Any deployment using artifact details (Docker registry, helm/terraform s3 location, branch, version/tag) is required to update their pipeline to use versions from AMG and delete artifact details from pipeline templates.

Teams can temporarily opt out of scans for pipeline hardcoded artifacts and allow builds to continue when harcoded artifact references are found in the pipeline templates by following the instructions in this doc - [https://salesforce.quip.com/PyvEAHILziag](https://salesforce.quip.com/PyvEAHILziag). 

Builds will start failing starting if harcoded artifact references are not removed. After you have an exception approval, please add the repo to the list here: [https://git.soma.salesforce.com/sfci/feature-rollout/blob/master/pipelines-validate-opt-out/feature.yaml](https://git.soma.salesforce.com/sfci/feature-rollout/blob/master/pipelines-validate-opt-out/feature.yaml)