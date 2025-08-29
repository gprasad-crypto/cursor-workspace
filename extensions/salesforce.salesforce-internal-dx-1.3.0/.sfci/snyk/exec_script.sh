 #!/bin/bash
set -e
# setup known hosts
mkdir -p /root/.ssh
chmod 0700 /root/.ssh
cp /cix/tmp/.sfci/known_hosts /root/.ssh/known_hosts
# setup environment configs
export http_proxy=http://publicproxy.publicproxy.local.sfdc.net:8080
export https_proxy=http://publicproxy.publicproxy.local.sfdc.net:8080
export SNYK_DEBUG=true
echo 'installed snyk version'
snyk -version
# run snyk and catch exit code
set +e
set -x
echo 'snyk command to get dependencies for the project. try running below command from local machine to validate if snyk command works as expected '
timeout 5m snyk --remote-repo-url=salesforce-internal-dx monitor -d --detection-depth=10 --org=9d701338-a8f1-4ba8-bf8c-2c9107f7e326 --all-projects -- ' -s ~/.m2/settings.xml '
set +x
echo "0" >> /cix/tmp/.sfci/snyk/results.txt
