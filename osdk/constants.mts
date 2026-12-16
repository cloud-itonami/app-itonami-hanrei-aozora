export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hanrei-aozora" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hanrei-aozora-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hanreiaozoraontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHanreiAozora" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hanrei Aozora Domain Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Hanrei Aozora platform covering mesh routing, Murakumo deployments, Kotoba component governance, ingestion records, pilot evaluations, and repository contracts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hanreiAozoraOntologyToRepositoryAnchor",
    "fromObject": "HanreiIngestionRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hanreiAozoraOntologyToCanonicalParent",
    "fromObject": "HanreiIngestionRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/hanrei-aozora-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HanreiIngestionRecord": "entityId",
  "KotobaComponent": "entityId",
  "MeshRoute": "entityId",
  "MurakumoDeployment": "entityId",
  "PilotEvaluation": "entityId",
  "RepositoryContract": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-mesh-route": {
    "objectType": "MeshRoute",
    "primaryKey": "entityId"
  },
  "approve-pilot-evaluation": {
    "objectType": "PilotEvaluation",
    "primaryKey": "entityId"
  },
  "enforce-repository-contract": {
    "objectType": "RepositoryContract",
    "primaryKey": "entityId"
  },
  "provision-murakumo-deployment": {
    "objectType": "MurakumoDeployment",
    "primaryKey": "entityId"
  },
  "register-ingestion-record": {
    "objectType": "HanreiIngestionRecord",
    "primaryKey": "entityId"
  },
  "register-kotoba-component": {
    "objectType": "KotobaComponent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
