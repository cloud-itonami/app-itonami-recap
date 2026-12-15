import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDeployment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetCount: {
      displayName: 'AssetCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    compatibilityDate: {
      displayName: 'CompatibilityDate';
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
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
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
    isProduction: {
      displayName: 'IsProduction';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nanoid: {
      displayName: 'Nanoid';
      multiplicity: false;
      nullable: false;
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new deployment record for the Recap worker, capturing configuration and asset metadata.
   */
  export interface Params {
    readonly assetCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly compatibilityDate: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProduction?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nanoid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new deployment record for the Recap worker, capturing configuration and asset metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDeployment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDeployment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new deployment record for the Recap worker, capturing configuration and asset metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [assetCount]
 * @param {ActionParam.PrimitiveType<"string">} compatibilityDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProduction]
 * @param {ActionParam.PrimitiveType<"string">} nanoid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface registerDeployment extends ActionDefinition<registerDeployment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDeployment';
    description: 'Registers a new deployment record for the Recap worker, capturing configuration and asset metadata.';
    displayName: 'Register Deployment';
    modifiedEntities: {
      DeploymentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDeployment.ParamsDefinition;
    rid: 'ri.action.register-deployment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-deployment';

    signatures: registerDeployment.Signatures;
  };
  apiName: 'registerDeployment';
  type: 'action';
  unsanitizedApiName: 'register-deployment';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDeployment: registerDeployment = {
  apiName: 'registerDeployment',
  type: 'action',
  unsanitizedApiName: 'register-deployment',
  osdkMetadata: $osdkMetadata,
};
