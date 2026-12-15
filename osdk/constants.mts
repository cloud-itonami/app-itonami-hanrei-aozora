export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hanrei-aozora" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hanrei-aozora-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hanreiaozora" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHanreiAozora" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hanrei Aozora Distribution Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the hanrei (判例) case-law distribution pipeline, covering ingestion, mesh routing, Murakumo cloud deployment, and pilot evaluation of the Aozora literary corpus analysis system." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hanrei-aozora-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HanreiIngestionRecord": "entityId",
  "MeshRoute": "entityId",
  "MurakumoDeployment": "entityId",
  "PilotEvaluation": "entityId",
  "RepositoryContract": "entityId",
  "KotobaComponent": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-ingestion-record": {
    "objectType": "HanreiIngestionRecord",
    "primaryKey": "entityId"
  },
  "activate-mesh-route": {
    "objectType": "MeshRoute",
    "primaryKey": "entityId"
  },
  "provision-murakumo-deployment": {
    "objectType": "MurakumoDeployment",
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
  "register-kotoba-component": {
    "objectType": "KotobaComponent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
