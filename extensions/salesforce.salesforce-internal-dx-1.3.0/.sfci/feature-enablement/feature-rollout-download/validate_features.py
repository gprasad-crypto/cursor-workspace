from github import Github, UnknownObjectException
from jsonschema import validate
from jsonschema.exceptions import ValidationError
import yaml, json, sys, os, logging, argparse

LOGGING_FORMAT = "%(asctime)s - %(name)s - %(levelname)s - %(message)s"
logger = logging.getLogger(__name__)

GIT_API_URL = "https://git.soma.salesforce.com/api/v3"
GIT_AUTH_TOKEN = "GIT_AUTH_TOKEN"


def parse_args():
    parser = argparse.ArgumentParser(
        "CLI for validating feature yaml files."
    )
    subparsers = parser.add_subparsers(dest="command")

    def validate_yaml_schema_parser():
        subparsers.add_parser(
            "validate_yaml_schema", help="Validate feature yaml file schema."
        )

    def validate_org_repo_case_parser():
        validate_org_repo_case = subparsers.add_parser(
            "validate_org_repo_case", help="Validate if org/repo's in feature yaml file are in the correct case."
        )
        validate_org_repo_case.add_argument(
            "--git_org_repos",
            required=True,
            help="Git org/repo names as comma separated values. Example: 'sfci/sharedlib1,dci/sharedlib,dci/pipeline'",
        )
    validate_yaml_schema_parser()
    validate_org_repo_case_parser()

    parser.add_argument(
        "-d",
        "--debug",
        required=False,
        help="Enable verbose output",
        action="store_true",
    )

    if len(sys.argv) == 1:
        parser.print_help(sys.stderr)
        sys.exit(1)
    return parser.parse_args()


def collect_feature_files():
    yaml_files=[]
    for root, dirs, files in os.walk(os.getcwd()):
        for file in files:
            if file.endswith(".yaml") and ("tests/resources/" not in root):
                yaml_files.append(os.path.join(root, file))
    return yaml_files


def validate_feature_files():
    yaml_files = collect_feature_files()
    for file in yaml_files:
        logger.info("Checking the yaml syntax in file " + file)
        yaml_data = yaml.safe_load(open(file))
        # For some reason in sfci-falcon-jenkins-mapping/feature.yaml the 'list' property contains a list of strings and not maps
        if file.endswith('strata-falcon-migration/feature.yaml'):
            logger.info("Validating schema for file " + file)
            strata_falcon_migration_schema = json.load(open("feature-schemas/strata-falcon-migration-schema.json"))
            # http://json-schema.org/understanding-json-schema/index.html
            validate(yaml_data, strata_falcon_migration_schema)
        else:
            if not file.endswith('sfci-falcon-jenkins-mapping/feature.yaml'):
                validate_duplicate_repos(yaml_data)

def validate_duplicate_repos(yaml_data):
    """Throw an error if there are duplicate org/repos in the yaml

    Arguments:
    yaml_data -- the data parsed from the yaml file
    """
    if 'list' in yaml_data:
        org_repos = []
        for entry in yaml_data['list']:
            org_repo = list(entry.keys())[0]
            if org_repo in org_repos:
                raise ValidationError("Duplicate org/repo entry " + org_repo + " detected.")
            org_repos.append(org_repo)

def validate_case(org_repos):
    if GIT_AUTH_TOKEN not in os.environ:
        logger.error(f"{GIT_AUTH_TOKEN} env is not set.")
        sys.exit(1)
    git_client = Github(
        base_url=GIT_API_URL,
        login_or_token=os.environ[GIT_AUTH_TOKEN],
        verify=True,
    )
    logger.info(org_repos)

    errors = []
    for org_repo in org_repos.split(","):
        org, repo = org_repo.strip().split("/")
        if "(" in repo or "*" in repo:  # skip regex repos
            continue
        logger.info(f"validating case for {org}/{repo}")
        expected_repo_full_name = f"{org}/{repo}"
        try:
            actual_repo_full_name = git_client.get_repo(expected_repo_full_name).full_name
            if expected_repo_full_name != actual_repo_full_name:
                errors.append(f"'{expected_repo_full_name}' should be '{actual_repo_full_name}'")
        except UnknownObjectException as e:
            logger.info(f"Failed to get details for {expected_repo_full_name}. error {e}")
    if errors:
        errors = '\n'.join(errors)
        logger.error(f"Case mismatch for the following org/repo's: \n{errors}")
        sys.exit(1)


if __name__ == '__main__':
    args = parse_args()
    if args.debug:
        logging.basicConfig(level=logging.DEBUG, format=LOGGING_FORMAT)
    else:
        logging.basicConfig(level=logging.INFO, format=LOGGING_FORMAT)
    if args.command == "validate_yaml_schema":
        validate_feature_files()
    if args.command == "validate_org_repo_case":
        validate_case(args.git_org_repos)