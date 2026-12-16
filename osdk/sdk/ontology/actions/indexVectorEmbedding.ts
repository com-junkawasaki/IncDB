import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace indexVectorEmbedding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dimensionality: {
      displayName: 'Dimensionality';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    embeddingId: {
      displayName: 'EmbeddingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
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
    hnswLevel: {
      displayName: 'HnswLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    indexedAt: {
      displayName: 'IndexedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isCompressed: {
      displayName: 'IsCompressed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    similarityScore: {
      displayName: 'SimilarityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Add a new vector embedding to the HNSW index with optional product quantization compression for approximate nearest-neighbor search.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dimensionality: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly embeddingId: ActionParam.PrimitiveType<'string'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hnswLevel: ActionParam.PrimitiveType<'integer'>;

    readonly indexedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isCompressed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly similarityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a new vector embedding to the HNSW index with optional product quantization compression for approximate nearest-neighbor search.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: indexVectorEmbedding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<indexVectorEmbedding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add a new vector embedding to the HNSW index with optional product quantization compression for approximate nearest-neighbor search.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} dimensionality
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} embeddingId
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} hnswLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [indexedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompressed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} similarityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface indexVectorEmbedding extends ActionDefinition<indexVectorEmbedding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'indexVectorEmbedding';
    description: 'Add a new vector embedding to the HNSW index with optional product quantization compression for approximate nearest-neighbor search.';
    displayName: 'Index Vector Embedding';
    modifiedEntities: {
      VectorEmbedding: {
        created: true;
        modified: false;
      };
    };
    parameters: indexVectorEmbedding.ParamsDefinition;
    rid: 'ri.action.index-vector-embedding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'index-vector-embedding';

    signatures: indexVectorEmbedding.Signatures;
  };
  apiName: 'indexVectorEmbedding';
  type: 'action';
  unsanitizedApiName: 'index-vector-embedding';
  osdkMetadata: typeof $osdkMetadata;
}

export const indexVectorEmbedding: indexVectorEmbedding = {
  apiName: 'indexVectorEmbedding',
  type: 'action',
  unsanitizedApiName: 'index-vector-embedding',
  osdkMetadata: $osdkMetadata,
};
