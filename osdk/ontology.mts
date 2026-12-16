import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHanreiIngestionRecord = defineObject({
  apiName: "HanreiIngestionRecord",
  displayName: "Hanrei Ingestion Record",
  pluralDisplayName: "Hanrei Ingestion Records",
  description: "A record of data ingested through the Hanrei pipeline, tracking source, validation state, and execution mode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceTopic: str(),
    ingestedAt: ts(),
    recordCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaComponent = defineObject({
  apiName: "KotobaComponent",
  displayName: "Kotoba Component",
  pluralDisplayName: "Kotoba Components",
  description: "A registered Kotoba S-form component with source, scale, trigger, and placement metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    sourcePath: str(),
    scale: int(),
    placementZone: str(),
    placementTier: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshRoute = defineObject({
  apiName: "MeshRoute",
  displayName: "Mesh Route",
  pluralDisplayName: "Mesh Routes",
  description: "A routing definition within the Hanrei mesh, connecting KSE topics to component execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeTopic: str(),
    targetComponent: str(),
    isActive: bool(),
    activatedAt: ts(),
    messageThroughput: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoDeployment = defineObject({
  apiName: "MurakumoDeployment",
  displayName: "Murakumo Deployment",
  pluralDisplayName: "Murakumo Deployments",
  description: "A deployment unit provisioned via the Murakumo system for running Hanrei workloads.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentName: str(),
    clusterId: str(),
    replicaCount: int(),
    provisionedAt: ts(),
    cpuLimit: dbl(),
    memoryLimit: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPilotEvaluation = defineObject({
  apiName: "PilotEvaluation",
  displayName: "Pilot Evaluation",
  pluralDisplayName: "Pilot Evaluations",
  description: "An evaluation record for a Hanrei pilot run, tracking approval status and metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evaluationName: str(),
    isApproved: bool(),
    approvedAt: ts(),
    successRate: dbl(),
    testCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryContract = defineObject({
  apiName: "RepositoryContract",
  displayName: "Repository Contract",
  pluralDisplayName: "Repository Contracts",
  description: "A governance contract binding repository-level invariants, dependency floors, and enforcement rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractName: str(),
    enforcementEnabled: bool(),
    enforcedAt: ts(),
    violationCount: int(),
    dependencyFloor: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMeshRouteTargetsComponent = defineLink({
  apiName: "meshRouteTargetsComponent",
  one: {
    object: objMeshRoute,
    metadata: {
      apiName: "targetedRoutes",
      displayName: "targetedRoutes",
      pluralDisplayName: "targetedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaComponent,
    metadata: {
      apiName: "targetingRoutes",
      displayName: "targetingRoutes",
      pluralDisplayName: "targetingRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoDeploymentHostsComponent = defineLink({
  apiName: "murakumoDeploymentHostsComponent",
  one: {
    object: objMurakumoDeployment,
    metadata: {
      apiName: "hostedComponents",
      displayName: "hostedComponents",
      pluralDisplayName: "hostedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaComponent,
    metadata: {
      apiName: "hostingDeployment",
      displayName: "hostingDeployment",
      pluralDisplayName: "hostingDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPilotEvaluationValidatesDeployment = defineLink({
  apiName: "pilotEvaluationValidatesDeployment",
  one: {
    object: objPilotEvaluation,
    metadata: {
      apiName: "validatedDeployments",
      displayName: "validatedDeployments",
      pluralDisplayName: "validatedDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoDeployment,
    metadata: {
      apiName: "validatingEvaluation",
      displayName: "validatingEvaluation",
      pluralDisplayName: "validatingEvaluation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepositoryContractGovernsDeployment = defineLink({
  apiName: "repositoryContractGovernsDeployment",
  one: {
    object: objRepositoryContract,
    metadata: {
      apiName: "governedDeployments",
      displayName: "governedDeployments",
      pluralDisplayName: "governedDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoDeployment,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIngestionRecordFeedsRoute = defineLink({
  apiName: "ingestionRecordFeedsRoute",
  one: {
    object: objHanreiIngestionRecord,
    metadata: {
      apiName: "feedingRecords",
      displayName: "feedingRecords",
      pluralDisplayName: "feedingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshRoute,
    metadata: {
      apiName: "fedRoute",
      displayName: "fedRoute",
      pluralDisplayName: "fedRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hanreiAozoraOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hanreiAozoraOntologyGovernedRecords",
      displayName: "hanreiAozoraOntologyGovernedRecords",
      pluralDisplayName: "hanreiAozoraOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHanreiIngestionRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hanreiAozoraOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hanreiAozoraOntologyDomainItems",
      displayName: "hanreiAozoraOntologyDomainItems",
      pluralDisplayName: "hanreiAozoraOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHanreiIngestionRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateMeshRoute = defineCreateObjectAction({
  objectType: objMeshRoute,
  apiName: "activate-mesh-route",
  displayName: "Activate Mesh Route",
  description: "Activates a mesh route, binding the KSE topic to the target Kotoba component and enabling message flow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeTopic: reqStr(),
    targetComponent: reqStr(),
    isActive: reqBool(),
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
  description: "Approves a pilot evaluation record, marking it as validated for production promotion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evaluationName: reqStr(),
    isApproved: reqBool(),
    approvedAt: reqTs(),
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
  description: "Applies contract enforcement rules against all governed deployments, checking dependency floors and invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractName: reqStr(),
    enforcementEnabled: reqBool(),
    enforcedAt: reqTs(),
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
  description: "Provisions a new Murakumo deployment with specified cluster, replica count, and resource limits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentName: reqStr(),
    clusterId: reqStr(),
    replicaCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterIngestionRecord = defineCreateObjectAction({
  objectType: objHanreiIngestionRecord,
  apiName: "register-ingestion-record",
  displayName: "Register Ingestion Record",
  description: "Registers a new ingestion record with validation digest and execution mode metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceTopic: reqStr(),
    ingestedAt: reqTs(),
    recordCount: reqInt(),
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
  description: "Registers a new Kotoba S-form component with source path, scale, and placement metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    sourcePath: reqStr(),
    scale: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
