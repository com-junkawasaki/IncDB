import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Incidence } from './Incidence.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VectorEmbedding {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'dimensionality'
    | 'egressPermitted'
    | 'embeddingId'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hnswLevel'
    | 'indexedAt'
    | 'isCompressed'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'similarityScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly embeddedIncidences: $SingleLinkAccessor<Incidence>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Dimensionality'
     */
    readonly dimensionality: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EmbeddingId'
     */
    readonly embeddingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HnswLevel'
     */
    readonly hnswLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IndexedAt'
     */
    readonly indexedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCompressed'
     */
    readonly isCompressed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SimilarityScore'
     */
    readonly similarityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VectorEmbedding, VectorEmbedding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VectorEmbedding.Props = keyof VectorEmbedding.Props,
  > = $Osdk.Instance<VectorEmbedding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VectorEmbedding.Props = keyof VectorEmbedding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VectorEmbedding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VectorEmbedding';
  primaryKeyApiName: 'embeddingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VectorEmbedding.ObjectSet;
    props: VectorEmbedding.Props;
    linksType: VectorEmbedding.Links;
    strictProps: VectorEmbedding.StrictProps;
    requiredProps: 'embeddingId';
    apiName: 'VectorEmbedding';
    description: 'A high-dimensional vector embedding used for semantic similarity search. Supports HNSW indexing and product quantization compression for efficient approximate nearest-neighbor retr';
    displayName: 'Vector Embedding';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      embeddedIncidences: $ObjectMetadata.Link<Incidence, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'embeddingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Dimensionality'
       */
      dimensionality: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmbeddingId'
       */
      embeddingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HnswLevel'
       */
      hnswLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndexedAt'
       */
      indexedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCompressed'
       */
      isCompressed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SimilarityScore'
       */
      similarityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VectorEmbedding';
    status: 'ACTIVE';
    titleProperty: 'embeddingId';
    type: 'object';
    visibility: undefined;
  };
}

export const VectorEmbedding = {
  type: 'object',
  apiName: 'VectorEmbedding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'embeddingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VectorEmbedding',
  },
} satisfies VectorEmbedding & { internalDoNotUseMetadata: { rid: string } } as VectorEmbedding;
