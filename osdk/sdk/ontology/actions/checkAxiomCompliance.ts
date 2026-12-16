import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkAxiomCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    axiomCategory: {
      displayName: 'AxiomCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    axiomId: {
      displayName: 'AxiomId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    axiomStatement: {
      displayName: 'AxiomStatement';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
      nullable: false;
      type: 'boolean';
    };
    lastCheckedAt: {
      displayName: 'LastCheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Validate all incidences in the world graph against the specified axiom, incrementing violation count if any constraints are breached.
   */
  export interface Params {
    readonly axiomCategory: ActionParam.PrimitiveType<'string'>;

    readonly axiomId: ActionParam.PrimitiveType<'string'>;

    readonly axiomStatement: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCheckedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate all incidences in the world graph against the specified axiom, incrementing violation count if any constraints are breached.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkAxiomCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkAxiomCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate all incidences in the world graph against the specified axiom, incrementing violation count if any constraints are breached.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} axiomCategory
 * @param {ActionParam.PrimitiveType<"string">} axiomId
 * @param {ActionParam.PrimitiveType<"string">} axiomStatement
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEnforced
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCheckedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [violationCount]
 */
export interface checkAxiomCompliance extends ActionDefinition<checkAxiomCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkAxiomCompliance';
    description: 'Validate all incidences in the world graph against the specified axiom, incrementing violation count if any constraints are breached.';
    displayName: 'Check Axiom Compliance';
    modifiedEntities: {
      TypeAxiom: {
        created: true;
        modified: false;
      };
    };
    parameters: checkAxiomCompliance.ParamsDefinition;
    rid: 'ri.action.check-axiom-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-axiom-compliance';

    signatures: checkAxiomCompliance.Signatures;
  };
  apiName: 'checkAxiomCompliance';
  type: 'action';
  unsanitizedApiName: 'check-axiom-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkAxiomCompliance: checkAxiomCompliance = {
  apiName: 'checkAxiomCompliance',
  type: 'action',
  unsanitizedApiName: 'check-axiom-compliance',
  osdkMetadata: $osdkMetadata,
};
