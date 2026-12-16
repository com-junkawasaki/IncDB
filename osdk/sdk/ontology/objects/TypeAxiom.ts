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

export namespace TypeAxiom {
  export type PropertyKeys =
    | 'axiomCategory'
    | 'axiomId'
    | 'axiomStatement'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEnforced'
    | 'lastCheckedAt'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'violationCount';

  export interface Links {
    readonly constrainedIncidences: Incidence.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AxiomCategory'
     */
    readonly axiomCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AxiomId'
     */
    readonly axiomId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AxiomStatement'
     */
    readonly axiomStatement: $PropType['string'] | undefined;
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
     *   display name: 'IsEnforced'
     */
    readonly isEnforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCheckedAt'
     */
    readonly lastCheckedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ViolationCount'
     */
    readonly violationCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TypeAxiom, TypeAxiom.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TypeAxiom.Props = keyof TypeAxiom.Props,
  > = $Osdk.Instance<TypeAxiom, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TypeAxiom.Props = keyof TypeAxiom.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TypeAxiom extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TypeAxiom';
  primaryKeyApiName: 'axiomId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TypeAxiom.ObjectSet;
    props: TypeAxiom.Props;
    linksType: TypeAxiom.Links;
    strictProps: TypeAxiom.StrictProps;
    requiredProps: 'axiomId';
    apiName: 'TypeAxiom';
    description: 'An axiom from the foundation layer that constrains how types, sets, and categories relate to each other. Axioms include internal logic rules, universe constraints, and witness cond';
    displayName: 'Type Axiom';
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
      constrainedIncidences: $ObjectMetadata.Link<Incidence, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'axiomId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AxiomCategory'
       */
      axiomCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AxiomId'
       */
      axiomId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AxiomStatement'
       */
      axiomStatement: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsEnforced'
       */
      isEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCheckedAt'
       */
      lastCheckedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ViolationCount'
       */
      violationCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.TypeAxiom';
    status: 'ACTIVE';
    titleProperty: 'axiomId';
    type: 'object';
    visibility: undefined;
  };
}

export const TypeAxiom = {
  type: 'object',
  apiName: 'TypeAxiom',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'axiomId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TypeAxiom',
  },
} satisfies TypeAxiom & { internalDoNotUseMetadata: { rid: string } } as TypeAxiom;
