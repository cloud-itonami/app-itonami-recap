import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateSummary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReviewed: {
      displayName: 'IsReviewed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    modelUsed: {
      displayName: 'ModelUsed';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summaryText: {
      displayName: 'SummaryText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tokenCount: {
      displayName: 'TokenCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Triggers the summarise graph node to produce a new summarisation artefact for a media item.
   */
  export interface Params {
    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReviewed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modelUsed: ActionParam.PrimitiveType<'string'>;

    readonly summaryText: ActionParam.PrimitiveType<'string'>;

    readonly tokenCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the summarise graph node to produce a new summarisation artefact for a media item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateSummary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateSummary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the summarise graph node to produce a new summarisation artefact for a media item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReviewed]
 * @param {ActionParam.PrimitiveType<"string">} modelUsed
 * @param {ActionParam.PrimitiveType<"string">} summaryText
 * @param {ActionParam.PrimitiveType<"integer">} tokenCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateSummary extends ActionDefinition<generateSummary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateSummary';
    description: 'Triggers the summarise graph node to produce a new summarisation artefact for a media item.';
    displayName: 'Generate Summary';
    modifiedEntities: {
      SummarisationArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: generateSummary.ParamsDefinition;
    rid: 'ri.action.generate-summary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-summary';

    signatures: generateSummary.Signatures;
  };
  apiName: 'generateSummary';
  type: 'action';
  unsanitizedApiName: 'generate-summary';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateSummary: generateSummary = {
  apiName: 'generateSummary',
  type: 'action',
  unsanitizedApiName: 'generate-summary',
  osdkMetadata: $osdkMetadata,
};
