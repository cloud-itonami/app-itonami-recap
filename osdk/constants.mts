export const REPO_FULL_NAME = "cloud-itonami/app-itonami-recap" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-recap-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.recapmediaagent" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRecap" as const;
export const ONTOLOGY_DISPLAY_NAME = "Recap Media Agent Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Recap media download, listing, and summarisation service covering media items, download jobs, graph nodes, summarisation artefacts, and operator sessions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/recap-media-agent-osdk/1" as const;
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
  "GraphNode": "entityId",
  "SummarisationArtifact": "entityId",
  "OperatorSession": "entityId",
  "DeploymentRecord": "entityId"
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
