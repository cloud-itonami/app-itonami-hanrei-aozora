import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionMurakumoDeployment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentId: {
      displayName: 'DeploymentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deploymentStatus: {
      displayName: 'DeploymentStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    deploymentTimestamp: {
      displayName: 'DeploymentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    targetZone: {
      displayName: 'TargetZone';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tier: {
      displayName: 'Tier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a new deployment of the hanrei system to the Murakumo cloud infrastructure.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentId: ActionParam.PrimitiveType<'string'>;

    readonly deploymentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly deploymentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nodeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly targetZone: ActionParam.PrimitiveType<'string'>;

    readonly tier?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new deployment of the hanrei system to the Murakumo cloud infrastructure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionMurakumoDeployment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionMurakumoDeployment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new deployment of the hanrei system to the Murakumo cloud infrastructure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deploymentId
 * @param {ActionParam.PrimitiveType<"string">} [deploymentStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} deploymentTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [nodeCount]
 * @param {ActionParam.PrimitiveType<"string">} targetZone
 * @param {ActionParam.PrimitiveType<"string">} [tier]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionMurakumoDeployment extends ActionDefinition<provisionMurakumoDeployment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionMurakumoDeployment';
    description: 'Initiates a new deployment of the hanrei system to the Murakumo cloud infrastructure.';
    displayName: 'Provision Murakumo Deployment';
    modifiedEntities: {
      MurakumoDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionMurakumoDeployment.ParamsDefinition;
    rid: 'ri.action.provision-murakumo-deployment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-murakumo-deployment';

    signatures: provisionMurakumoDeployment.Signatures;
  };
  apiName: 'provisionMurakumoDeployment';
  type: 'action';
  unsanitizedApiName: 'provision-murakumo-deployment';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionMurakumoDeployment: provisionMurakumoDeployment = {
  apiName: 'provisionMurakumoDeployment',
  type: 'action',
  unsanitizedApiName: 'provision-murakumo-deployment',
  osdkMetadata: $osdkMetadata,
};
