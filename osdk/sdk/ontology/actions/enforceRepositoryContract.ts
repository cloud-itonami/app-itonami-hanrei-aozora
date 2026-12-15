import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceRepositoryContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractScope: {
      displayName: 'ContractScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractTimestamp: {
      displayName: 'ContractTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    contractVersion: {
      displayName: 'ContractVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dependencyCount: {
      displayName: 'DependencyCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Toggles enforcement of the repository contract in the CI pipeline.
   */
  export interface Params {
    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly contractVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dependencyCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Toggles enforcement of the repository contract in the CI pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceRepositoryContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceRepositoryContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Toggles enforcement of the repository contract in the CI pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} [contractScope]
 * @param {ActionParam.PrimitiveType<"timestamp">} contractTimestamp
 * @param {ActionParam.PrimitiveType<"string">} contractVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [dependencyCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforced]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceRepositoryContract extends ActionDefinition<enforceRepositoryContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceRepositoryContract';
    description: 'Toggles enforcement of the repository contract in the CI pipeline.';
    displayName: 'Enforce Repository Contract';
    modifiedEntities: {
      RepositoryContract: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceRepositoryContract.ParamsDefinition;
    rid: 'ri.action.enforce-repository-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-repository-contract';

    signatures: enforceRepositoryContract.Signatures;
  };
  apiName: 'enforceRepositoryContract';
  type: 'action';
  unsanitizedApiName: 'enforce-repository-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceRepositoryContract: enforceRepositoryContract = {
  apiName: 'enforceRepositoryContract',
  type: 'action',
  unsanitizedApiName: 'enforce-repository-contract',
  osdkMetadata: $osdkMetadata,
};
