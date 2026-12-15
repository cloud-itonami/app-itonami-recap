import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-recap under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMediaItem = defineObject({
  apiName: "MediaItem",
  displayName: "Media Item",
  pluralDisplayName: "Media Items",
  description: "A media asset (video or audio) available for download from a configured source platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    platform: str(),
    title: str(),
    durationSeconds: int(),
    mediaType: str(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDownloadJob = defineObject({
  apiName: "DownloadJob",
  displayName: "Download Job",
  pluralDisplayName: "Download Jobs",
  description: "A job record tracking the lifecycle of a media download initiated via the Recap agent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    status: str(),
    outputPath: str(),
    fileSizeBytes: int(),
    startedAt: ts(),
    completedAt: ts(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphNode = defineObject({
  apiName: "GraphNode",
  displayName: "Graph Node",
  pluralDisplayName: "Graph Nodes",
  description: "A node in the LangGraph execution graph representing a discrete processing step (download, list, summarize, health, get-info).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    graphName: str(),
    executionCount: int(),
    avgLatencyMs: dbl(),
    lastExecutedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSummarisationArtifact = defineObject({
  apiName: "SummarisationArtifact",
  displayName: "Summarisation Artefact",
  pluralDisplayName: "Summarisation Artefacts",
  description: "An output artefact produced by the summarise graph node, containing a text or structured summary of a media item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    summaryText: str(),
    modelUsed: str(),
    tokenCount: int(),
    generatedAt: ts(),
    confidenceScore: dbl(),
    isReviewed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorSession = defineObject({
  apiName: "OperatorSession",
  displayName: "Operator Session",
  pluralDisplayName: "Operator Sessions",
  description: "A session record for an operator interacting with the Recap UI or API surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    uiType: str(),
    sessionStartedAt: ts(),
    sessionEndedAt: ts(),
    isActive: bool(),
    capabilitiesUsed: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentRecord = defineObject({
  apiName: "DeploymentRecord",
  displayName: "Deployment Record",
  pluralDisplayName: "Deployment Records",
  description: "A record of a deployment to the Cloudflare Workers runtime, tracking configuration and release state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    nanoid: str(),
    compatibilityDate: str(),
    deployedAt: ts(),
    isProduction: bool(),
    assetCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasDownloadJob = defineLink({
  apiName: "hasDownloadJob",
  one: {
    object: objMediaItem,
    metadata: {
      apiName: "downloadJobs",
      displayName: "downloadJobs",
      pluralDisplayName: "downloadJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDownloadJob,
    metadata: {
      apiName: "sourceMediaItem",
      displayName: "sourceMediaItem",
      pluralDisplayName: "sourceMediaItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutedByNode = defineLink({
  apiName: "executedByNode",
  one: {
    object: objDownloadJob,
    metadata: {
      apiName: "graphNodes",
      displayName: "graphNodes",
      pluralDisplayName: "graphNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphNode,
    metadata: {
      apiName: "executingJob",
      displayName: "executingJob",
      pluralDisplayName: "executingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesArtefact = defineLink({
  apiName: "producesArtefact",
  one: {
    object: objGraphNode,
    metadata: {
      apiName: "summarisationArtifacts",
      displayName: "summarisationArtifacts",
      pluralDisplayName: "summarisationArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSummarisationArtifact,
    metadata: {
      apiName: "producingNode",
      displayName: "producingNode",
      pluralDisplayName: "producingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInitiatedBySession = defineLink({
  apiName: "initiatedBySession",
  one: {
    object: objOperatorSession,
    metadata: {
      apiName: "downloadJobs",
      displayName: "downloadJobs",
      pluralDisplayName: "downloadJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDownloadJob,
    metadata: {
      apiName: "initiatingSession",
      displayName: "initiatingSession",
      pluralDisplayName: "initiatingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeployedToRecord = defineLink({
  apiName: "deployedToRecord",
  one: {
    object: objGraphNode,
    metadata: {
      apiName: "deploymentRecords",
      displayName: "deploymentRecords",
      pluralDisplayName: "deploymentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentRecord,
    metadata: {
      apiName: "deployedNode",
      displayName: "deployedNode",
      pluralDisplayName: "deployedNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateDownload = defineCreateObjectAction({
  objectType: objDownloadJob,
  apiName: "initiate-download",
  displayName: "Initiate Download",
  description: "Creates a new download job for a given media item, setting status to pending and recording the start time.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    status: reqStr(),
    outputPath: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkJobComplete = defineCreateObjectAction({
  objectType: objDownloadJob,
  apiName: "mark-job-complete",
  displayName: "Mark Job Complete",
  description: "Transitions a download job from running to completed, recording the completion timestamp and output path.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    status: reqStr(),
    outputPath: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateSummary = defineCreateObjectAction({
  objectType: objSummarisationArtifact,
  apiName: "generate-summary",
  displayName: "Generate Summary",
  description: "Triggers the summarise graph node to produce a new summarisation artefact for a media item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    summaryText: reqStr(),
    modelUsed: reqStr(),
    tokenCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenOperatorSession = defineCreateObjectAction({
  objectType: objOperatorSession,
  apiName: "open-operator-session",
  displayName: "Open Operator Session",
  description: "Opens a new operator session, recording the start time and capabilities available to the operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    uiType: reqStr(),
    sessionStartedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDeployment = defineCreateObjectAction({
  objectType: objDeploymentRecord,
  apiName: "register-deployment",
  displayName: "Register Deployment",
  description: "Registers a new deployment record for the Recap worker, capturing configuration and asset metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    nanoid: reqStr(),
    compatibilityDate: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCheckMediaAvailability = defineCreateObjectAction({
  objectType: objMediaItem,
  apiName: "check-media-availability",
  displayName: "Check Media Availability",
  description: "Updates a media item's availability status and last-checked timestamp by probing the source platform.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    platform: reqStr(),
    title: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
