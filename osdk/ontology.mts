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
  description: "Common governed interface for cloud-itonami/app-itonami-hanrei-aozora under ADR-2608130100 and ADR-0093.",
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

export const objHanreiIngestionRecord = defineObject({
  apiName: "HanreiIngestionRecord",
  displayName: "Hanrei Ingestion Record",
  pluralDisplayName: "Hanrei Ingestion Records",
  description: "A single ingestion event for a case-law or literary text artifact entering the hanrei pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceDocumentId: str(),
    ingestionTimestamp: ts(),
    corpusCategory: str(),
    ingestionStatus: str(),
    wordCount: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshRoute = defineObject({
  apiName: "MeshRoute",
  displayName: "Mesh Route",
  pluralDisplayName: "Mesh Routes",
  description: "A routing definition within the hanrei mesh that directs KSE events to specific processing components.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeId: str(),
    sourceTopic: str(),
    targetComponent: str(),
    scale: int(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoDeployment = defineObject({
  apiName: "MurakumoDeployment",
  displayName: "Murakumo Deployment",
  pluralDisplayName: "Murakumo Deployments",
  description: "A cloud deployment configuration for the hanrei system on the Murakumo infrastructure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentId: str(),
    deploymentTimestamp: ts(),
    targetZone: str(),
    tier: str(),
    deploymentStatus: str(),
    nodeCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPilotEvaluation = defineObject({
  apiName: "PilotEvaluation",
  displayName: "Pilot Evaluation",
  pluralDisplayName: "Pilot Evaluations",
  description: "An evaluation run of the hanrei pilot system measuring performance and correctness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evaluationId: str(),
    evaluationTimestamp: ts(),
    testSuiteName: str(),
    passRate: dbl(),
    totalTests: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryContract = defineObject({
  apiName: "RepositoryContract",
  displayName: "Repository Contract",
  pluralDisplayName: "Repository Contracts",
  description: "A formal contract governing the structure, dependencies, and invariants of the hanrei repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractId: str(),
    contractTimestamp: ts(),
    contractVersion: str(),
    dependencyCount: int(),
    isEnforced: bool(),
    contractScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaComponent = defineObject({
  apiName: "KotobaComponent",
  displayName: "Kotoba Component",
  pluralDisplayName: "Kotoba Components",
  description: "A Kotoba S-form component definition registered in the hanrei application manifest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    sourcePath: str(),
    componentScale: int(),
    triggerTopic: str(),
    requiredCapabilities: str(),
    isRegistered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIngestionToRoute = defineLink({
  apiName: "ingestionToRoute",
  one: {
    object: objHanreiIngestionRecord,
    metadata: {
      apiName: "ingestionRecords",
      displayName: "ingestionRecords",
      pluralDisplayName: "ingestionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshRoute,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteToDeployment = defineLink({
  apiName: "routeToDeployment",
  one: {
    object: objMeshRoute,
    metadata: {
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoDeployment,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentToEvaluation = defineLink({
  apiName: "deploymentToEvaluation",
  one: {
    object: objMurakumoDeployment,
    metadata: {
      apiName: "evaluations",
      displayName: "evaluations",
      pluralDisplayName: "evaluations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPilotEvaluation,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractToComponent = defineLink({
  apiName: "contractToComponent",
  one: {
    object: objRepositoryContract,
    metadata: {
      apiName: "components",
      displayName: "components",
      pluralDisplayName: "components",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaComponent,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentToIngestion = defineLink({
  apiName: "componentToIngestion",
  one: {
    object: objKotobaComponent,
    metadata: {
      apiName: "ingestionRecords",
      displayName: "ingestionRecords",
      pluralDisplayName: "ingestionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHanreiIngestionRecord,
    metadata: {
      apiName: "component",
      displayName: "component",
      pluralDisplayName: "component",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterIngestionRecord = defineCreateObjectAction({
  objectType: objHanreiIngestionRecord,
  apiName: "register-ingestion-record",
  displayName: "Register Ingestion Record",
  description: "Creates a new ingestion record when a document enters the hanrei pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceDocumentId: reqStr(),
    ingestionTimestamp: reqTs(),
    corpusCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMeshRoute = defineCreateObjectAction({
  objectType: objMeshRoute,
  apiName: "activate-mesh-route",
  displayName: "Activate Mesh Route",
  description: "Sets a mesh route to active status, enabling KSE event routing to the target component.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeId: reqStr(),
    sourceTopic: reqStr(),
    targetComponent: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionMurakumoDeployment = defineCreateObjectAction({
  objectType: objMurakumoDeployment,
  apiName: "provision-murakumo-deployment",
  displayName: "Provision Murakumo Deployment",
  description: "Initiates a new deployment of the hanrei system to the Murakumo cloud infrastructure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentId: reqStr(),
    deploymentTimestamp: reqTs(),
    targetZone: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePilotEvaluation = defineCreateObjectAction({
  objectType: objPilotEvaluation,
  apiName: "approve-pilot-evaluation",
  displayName: "Approve Pilot Evaluation",
  description: "Marks a pilot evaluation as approved for promotion to production.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evaluationId: reqStr(),
    evaluationTimestamp: reqTs(),
    testSuiteName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceRepositoryContract = defineCreateObjectAction({
  objectType: objRepositoryContract,
  apiName: "enforce-repository-contract",
  displayName: "Enforce Repository Contract",
  description: "Toggles enforcement of the repository contract in the CI pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractId: reqStr(),
    contractTimestamp: reqTs(),
    contractVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaComponent = defineCreateObjectAction({
  objectType: objKotobaComponent,
  apiName: "register-kotoba-component",
  displayName: "Register Kotoba Component",
  description: "Registers a new Kotoba S-form component in the hanrei application manifest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    sourcePath: reqStr(),
    componentScale: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
