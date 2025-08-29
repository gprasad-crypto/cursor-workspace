@Library('sfci-pipeline-sharedlib') _
import net.sfdc.dci.BuildUtils
import groovy.json.JsonSlurper
import net.sfdc.dci.v1.GitHubUtilsImpl
build_cause = "${currentBuild.getBuildCauses()[0].shortDescription}"

def envDef = [
    //buildImage: '331455399823.dkr.ecr.us-east-2.amazonaws.com/sfci/sfci-support/slack-metrics-image:10',
    stopSuccessEmail: true
]
// Add more features which can be auto-approved
def AUTO_APPROVAL_FEATURES = [ "gav-validation/feature.yaml",
"python-packages/feature.yaml"
                              ]

executePipeline(envDef)  {
    // When jenkins job finds git repositories, pull-requests, it will create jobs dynamically.
    if(build_cause.contains("indexing")) {
        echo "Branch indexing doesn't need to run any workflow & hence exiting"
        return
    }
    hostName = env.BUILD_URL

    def changedOrgs=[:]
    def orgNames = ""
    def indexUrl = "https://nexus-proxy.repo.local.sfdc.net/nexus/repository/pypi-all/simple"

    stage("Yaml file validations"){
        // run utests

        sh "pip3 install --index-url ${indexUrl} mock pytest pyyaml jsonschema PyGithub"
        sh "python3 -m pytest"

        // validate yaml json schema
        sh "python3 validate_features.py validate_yaml_schema"
    }

    stage("Auto PR Approval and Safe Change Validations"){

        withCredentials([
                    usernamePassword(credentialsId: 'sfci-git', usernameVariable: 'gitUserID', passwordVariable: 'gitUserPass')
                ]){

            try {
                   env.GIT_COMMIT_SHA = sh (
                                   script: 'git rev-parse --short HEAD',
                                   returnStdout: true
                                ).trim()

                   echo("GIT_COMMIT_SHA is " + env.GIT_COMMIT_SHA)

                   sh (
                       script: 'git symbolic-ref refs/remotes/origin/HEAD refs/remotes/origin/master',
                       returnStdout: false
                      )

                   def changedFiles = sh (
                            script: "git --no-pager diff origin/HEAD --name-only ${env.GIT_COMMIT_SHA}",
                            returnStdout: true
                        )
                   echo("Changed file/files : " + changedFiles)
                   if (isFeatureFileChanged(changedFiles, "sq-coverage-reader")) {
                     String validationMessage = "Your changes include updating an org/repo to the exception list of Safe Change compliance. For any new addition, please make sure you've gone through the process of getting approvals \
                     from EVPs/blue ribbon architects including SFCI/Sonarqube/MR product owners @andrey-falko, @jonathan-brown, @jvergara."
                     GitHubUtilsImpl.createComment(this, env.CHANGE_ID, validationMessage)
                   }
                   if (isFeatureFileChanged(changedFiles, "allow-centos7-build")) {
                     String validationMessage = "Your changes include updating an org/repo to the exception list of Rhel9. For any new addition, please make sure you've have got an approval \
                     from SFCI/Rhel9 POs @andrey-falko, @ccherukuri, @raghavan-raghunathan @pankaj-chugh"
                     GitHubUtilsImpl.createComment(this, env.CHANGE_ID, validationMessage)
                   }
                   if (isApplicableForAutoApproval(changedFiles, AUTO_APPROVAL_FEATURES)) {
                      echo "PR looks good so Approving & Merging the PR"
                      GitHubUtilsImpl.approvePR(this, env.CHANGE_ID, 'sfci-git')
                      GitHubUtilsImpl.mergePR(this, env.CHANGE_ID, 'sfci-git', null, 'squash')
                   } else {
                    def autoApprovalDeniedMessage = "Your changes are not applicable for auto-approval. Please go through readme for more details & reach out to [HDPS Support slack channel](https://salesforce-internal.slack.com/archives/CG2A365BK) for approval"
                    echo(autoApprovalDeniedMessage)
                    GitHubUtilsImpl.createComment(this, env.CHANGE_ID, autoApprovalDeniedMessage)
                   }

            } catch (Exception e) {
                def errorMessage = "Exception occured in PR Auto Approval. Please go through readme for more details & reach out to [HDPS Support slack channel](https://salesforce-internal.slack.com/archives/CG2A365BK) for approval if required."
                GitHubUtilsImpl.createComment(this, env.CHANGE_ID, errorMessage)
                echo(errorMessage +  " : " + e.getMessage())
               }
        }
    }
}

def boolean isApplicableForAutoApproval(def changedFiles, def autoApprovalFeatures) {
    List<String> changedFileList = changedFiles.split('\n').collect { it.trim() as String }
    for (String changedFile : changedFileList) {
        if (!autoApprovalFeatures.contains(changedFile)) {
            // Do not Auto Approve PR if feature is not from AUTO_APPROVAL_FEATURES.
            return false
        }
    }
    return true
}

def boolean isFeatureFileChanged(def changedFiles, String featureName) {
    final List<String> changedFileList = changedFiles.split('\n').collect { it.trim() as String }
    final String featureFilePath = "${featureName}/feature.yaml"
    for (String changedFile : changedFileList) {
        if (featureFilePath == changedFile) {
            return true
        }
    }
    return false
}
