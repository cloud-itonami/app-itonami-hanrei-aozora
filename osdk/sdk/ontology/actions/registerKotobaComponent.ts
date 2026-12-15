import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerKotobaComponent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentName: {
      displayName: 'ComponentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentScale: {
      displayName: 'ComponentScale';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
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
    isRegistered: {
      displayName: 'IsRegistered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requiredCapabilities: {
      displayName: 'RequiredCapabilities';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourcePath: {
      displayName: 'SourcePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggerTopic: {
      displayName: 'TriggerTopic';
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
   * Registers a new Kotoba S-form component in the hanrei application manifest.
   */
  export interface Params {
    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly componentScale: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRegistered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requiredCapabilities?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourcePath: ActionParam.PrimitiveType<'string'>;

    readonly triggerTopic?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new Kotoba S-form component in the hanrei application manifest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerKotobaComponent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerKotobaComponent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new Kotoba S-form component in the hanrei application manifest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"integer">} componentScale
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRegistered]
 * @param {ActionParam.PrimitiveType<"string">} [requiredCapabilities]
 * @param {ActionParam.PrimitiveType<"string">} sourcePath
 * @param {ActionParam.PrimitiveType<"string">} [triggerTopic]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerKotobaComponent extends ActionDefinition<registerKotobaComponent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerKotobaComponent';
    description: 'Registers a new Kotoba S-form component in the hanrei application manifest.';
    displayName: 'Register Kotoba Component';
    modifiedEntities: {
      KotobaComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: registerKotobaComponent.ParamsDefinition;
    rid: 'ri.action.register-kotoba-component';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-kotoba-component';

    signatures: registerKotobaComponent.Signatures;
  };
  apiName: 'registerKotobaComponent';
  type: 'action';
  unsanitizedApiName: 'register-kotoba-component';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerKotobaComponent: registerKotobaComponent = {
  apiName: 'registerKotobaComponent',
  type: 'action',
  unsanitizedApiName: 'register-kotoba-component',
  osdkMetadata: $osdkMetadata,
};
