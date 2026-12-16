<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hanrei-aozora — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hanrei-aozora-v1`
- **Display Name**: Hanrei Aozora Domain Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hanreiAozoraOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hanreiAozoraOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HanreiIngestionRecord` (PK: `entityId`) — A record of data ingested through the Hanrei pipeline, tracking source, validation state, and execution mode.
- `KotobaComponent` (PK: `entityId`) — A registered Kotoba S-form component with source, scale, trigger, and placement metadata.
- `MeshRoute` (PK: `entityId`) — A routing definition within the Hanrei mesh, connecting KSE topics to component execution.
- `MurakumoDeployment` (PK: `entityId`) — A deployment unit provisioned via the Murakumo system for running Hanrei workloads.
- `PilotEvaluation` (PK: `entityId`) — An evaluation record for a Hanrei pilot run, tracking approval status and metrics.
- `RepositoryContract` (PK: `entityId`) — A governance contract binding repository-level invariants, dependency floors, and enforcement rules.
