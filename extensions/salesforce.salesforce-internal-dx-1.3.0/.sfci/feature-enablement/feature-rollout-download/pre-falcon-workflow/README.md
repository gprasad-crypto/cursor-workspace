# pre-falcon-workflow

The Pre Falcon workflow is used by customers who are not onboarded to SFCI but want a way to upload their docker images to ECRs in Falcon. The build running for this workflow skips certain checks (like credential scanning) that are enabled by default in other SFCI workflows. The feature list here should only contain the orgs and repos which are maintained for running the pre falcon workflows. No other orgs/repos should be added. 
