export const REPO_FULL_NAME = "cloud-itonami/app-itonami-recap" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-recap-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.recapmediaops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRecap" as const;
export const ONTOLOGY_DISPLAY_NAME = "Recap Media Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the recap media-download, listing, and summarisation pipeline spanning LangGraph dispatch, operator sessions, and deployment records." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "recapMediaOpsToRepositoryAnchor",
    "fromObject": "MediaItem",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "recapMediaOpsToCanonicalParent",
    "fromObject": "MediaItem",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/recap-media-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MediaItem": "entityId",
  "DownloadJob": "entityId",
  "SummarisationArtifact": "entityId",
  "OperatorSession": "entityId",
  "DeploymentRecord": "entityId",
  "GraphNode": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-download": {
    "objectType": "DownloadJob",
    "primaryKey": "entityId"
  },
  "mark-job-complete": {
    "objectType": "DownloadJob",
    "primaryKey": "entityId"
  },
  "generate-summary": {
    "objectType": "SummarisationArtifact",
    "primaryKey": "entityId"
  },
  "open-operator-session": {
    "objectType": "OperatorSession",
    "primaryKey": "entityId"
  },
  "register-deployment": {
    "objectType": "DeploymentRecord",
    "primaryKey": "entityId"
  },
  "check-media-availability": {
    "objectType": "MediaItem",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
