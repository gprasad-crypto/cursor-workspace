***IMPORTANT***

***DO NOT DELETE dev-instances.yaml and exceptions.yaml***

Since, feature-enablement-checker container requires a file to be mounted on the container so that shared library can read the results from the file, we cannot use this 
container for dynamic resourcing as dynamic resourcing is done even before a build agent is assigned to a pipeline. We cannot use dsl WORKSPACE here because of absence of
build agent.
Thus, we will use the old way of getting the instance list.
