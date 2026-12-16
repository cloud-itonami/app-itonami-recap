<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-recap — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-recap-v1`
- **Display Name**: Recap Media Operations Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `recapMediaOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `recapMediaOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MediaItem` (PK: `entityId`) — A media asset (video or audio) available for download from a configured source platform.
- `DownloadJob` (PK: `entityId`) — A tracked download operation initiated by the LangGraph pipeline for a specific media item.
- `SummarisationArtifact` (PK: `entityId`) — An AI-generated summary produced by the LangGraph summarise graph for a downloaded media item.
- `OperatorSession` (PK: `entityId`) — An authenticated operator session granting access to the recap operator UI and action surface.
- `DeploymentRecord` (PK: `entityId`) — A record of a deployment event for the recap service, tracking version, environment, and health.
- `GraphNode` (PK: `entityId`) — A node in the LangGraph execution graph representing a discrete processing step (download, list, health, summarize).
