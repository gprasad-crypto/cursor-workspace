Add your org/repo entry in gcp-flag-deprecation-bypass/feature.yaml file if you want to bypass deprecated gcp flags(publish_to_gcp and copy_docker_artifacts_to_gcp_repo) check.

Note: You need to file a WI on your team for moving away from the deprecated flag with the timelines and associate it in the metadata field of your org/repo. Refer below example entry:
```
list:
- org1/repo1:
    WI: <Work Item>
```
