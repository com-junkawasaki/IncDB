import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Incidence } from './Incidence.js';
import type { EventRecord } from './EventRecord.js';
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

export namespace WorldGraph {
  export type PropertyKeys =
    | 'bisimulationClassCount'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'eventId'
    | 'executionMode'
    | 'governanceStatus'
    | 'graphId'
    | 'isConsistent'
    | 'lastSnapshotTimestamp'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'totalIncidenceCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly incidences: Incidence.ObjectSet;
    readonly originatingEvents: $SingleLinkAccessor<EventRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BisimulationClassCount'
     */
    readonly bisimulationClassCount: $PropType['integer'] | undefined;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventId'
     */
    readonly eventId: $PropType['string'] | undefined;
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
     *   display name: 'GraphId'
     */
    readonly graphId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsConsistent'
     */
    readonly isConsistent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSnapshotTimestamp'
     */
    readonly lastSnapshotTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'TotalIncidenceCount'
     */
    readonly totalIncidenceCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<WorldGraph, WorldGraph.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorldGraph.Props = keyof WorldGraph.Props,
  > = $Osdk.Instance<WorldGraph, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorldGraph.Props = keyof WorldGraph.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorldGraph extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorldGraph';
  primaryKeyApiName: 'graphId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorldGraph.ObjectSet;
    props: WorldGraph.Props;
    linksType: WorldGraph.Links;
    strictProps: WorldGraph.StrictProps;
    requiredProps: 'graphId';
    apiName: 'WorldGraph';
    description: "The central graph structure that holds all incidences and their relationships. Designed around Rust's borrow checker for memory safety. Serves as the single source of truth for the";
    displayName: 'World Graph';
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
      incidences: $ObjectMetadata.Link<Incidence, true>;
      originatingEvents: $ObjectMetadata.Link<EventRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'graphId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BisimulationClassCount'
       */
      bisimulationClassCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventId'
       */
      eventId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GraphId'
       */
      graphId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConsistent'
       */
      isConsistent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSnapshotTimestamp'
       */
      lastSnapshotTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'TotalIncidenceCount'
       */
      totalIncidenceCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.WorldGraph';
    status: 'ACTIVE';
    titleProperty: 'graphId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorldGraph = {
  type: 'object',
  apiName: 'WorldGraph',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'graphId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorldGraph',
  },
} satisfies WorldGraph & { internalDoNotUseMetadata: { rid: string } } as WorldGraph;
