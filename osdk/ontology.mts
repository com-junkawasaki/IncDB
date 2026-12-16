import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIncidence = defineObject({
  apiName: "Incidence",
  displayName: "Incidence",
  pluralDisplayName: "Incidences",
  description: "The fundamental primitive entity in IncDB. All structures (Type, Set, Category) are defined as patterns of Incidence. Incidence is the sole basic entity in the system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRef: str(),
    targetRef: str(),
    patternType: str(),
    coinductive: bool(),
    graphId: str(),
    axiomId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorldGraph = defineObject({
  apiName: "WorldGraph",
  displayName: "World Graph",
  pluralDisplayName: "World Graphs",
  description: "The central graph structure that holds all incidences and their relationships. Designed around Rust's borrow checker for memory safety. Serves as the single source of truth for the",
  primaryKeyPropertyApiName: "graphId",
  titlePropertyApiName: "graphId",
  implementsInterfaces: interfaceMapping,
  properties: {
    graphId: str(),
    totalIncidenceCount: int(),
    bisimulationClassCount: int(),
    lastSnapshotTimestamp: ts(),
    isConsistent: bool(),
    eventId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEventRecord = defineObject({
  apiName: "EventRecord",
  displayName: "Event Record",
  pluralDisplayName: "Event Records",
  description: "An event-sourced record representing a state change in the world graph. Events are the append-only log that drives the event-sourced graph builder and entity state store.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    aggregateId: str(),
    eventSequence: int(),
    eventPayload: str(),
    occurredAt: ts(),
    isCommitted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVectorEmbedding = defineObject({
  apiName: "VectorEmbedding",
  displayName: "Vector Embedding",
  pluralDisplayName: "Vector Embeddings",
  description: "A high-dimensional vector embedding used for semantic similarity search. Supports HNSW indexing and product quantization compression for efficient approximate nearest-neighbor retr",
  primaryKeyPropertyApiName: "embeddingId",
  titlePropertyApiName: "embeddingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    embeddingId: str(),
    dimensionality: int(),
    similarityScore: dbl(),
    hnswLevel: int(),
    isCompressed: bool(),
    indexedAt: ts(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatalogPattern = defineObject({
  apiName: "DatalogPattern",
  displayName: "Datalog Pattern",
  pluralDisplayName: "Datalog Patterns",
  description: "A declarative query pattern expressed in Incidence Datalog. Patterns are matched against the world graph to derive new incidences or answer queries.",
  primaryKeyPropertyApiName: "patternId",
  titlePropertyApiName: "patternId",
  implementsInterfaces: interfaceMapping,
  properties: {
    patternId: str(),
    patternBody: str(),
    patternHead: str(),
    isCoinductive: bool(),
    matchCount: int(),
    lastEvaluatedAt: ts(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTypeAxiom = defineObject({
  apiName: "TypeAxiom",
  displayName: "Type Axiom",
  pluralDisplayName: "Type Axioms",
  description: "An axiom from the foundation layer that constrains how types, sets, and categories relate to each other. Axioms include internal logic rules, universe constraints, and witness cond",
  primaryKeyPropertyApiName: "axiomId",
  titlePropertyApiName: "axiomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    axiomId: str(),
    axiomCategory: str(),
    axiomStatement: str(),
    isEnforced: bool(),
    violationCount: int(),
    lastCheckedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorldGraphContainsIncidence = defineLink({
  apiName: "worldGraphContainsIncidence",
  one: {
    object: objWorldGraph,
    metadata: {
      apiName: "incidences",
      displayName: "incidences",
      pluralDisplayName: "incidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidence,
    metadata: {
      apiName: "containingWorldGraph",
      displayName: "containingWorldGraph",
      pluralDisplayName: "containingWorldGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphId",
});

export const linkIncidenceParticipatesInPattern = defineLink({
  apiName: "incidenceParticipatesInPattern",
  one: {
    object: objIncidence,
    metadata: {
      apiName: "matchedPatterns",
      displayName: "matchedPatterns",
      pluralDisplayName: "matchedPatterns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatalogPattern,
    metadata: {
      apiName: "participatingIncidences",
      displayName: "participatingIncidences",
      pluralDisplayName: "participatingIncidences",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventRecordMutatesWorldGraph = defineLink({
  apiName: "eventRecordMutatesWorldGraph",
  one: {
    object: objEventRecord,
    metadata: {
      apiName: "mutatedWorldGraphs",
      displayName: "mutatedWorldGraphs",
      pluralDisplayName: "mutatedWorldGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorldGraph,
    metadata: {
      apiName: "originatingEvents",
      displayName: "originatingEvents",
      pluralDisplayName: "originatingEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eventId",
});

export const linkIncidenceEmbedsAsVector = defineLink({
  apiName: "incidenceEmbedsAsVector",
  one: {
    object: objIncidence,
    metadata: {
      apiName: "embeddings",
      displayName: "embeddings",
      pluralDisplayName: "embeddings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVectorEmbedding,
    metadata: {
      apiName: "embeddedIncidences",
      displayName: "embeddedIncidences",
      pluralDisplayName: "embeddedIncidences",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTypeAxiomConstrainsIncidence = defineLink({
  apiName: "typeAxiomConstrainsIncidence",
  one: {
    object: objTypeAxiom,
    metadata: {
      apiName: "constrainedIncidences",
      displayName: "constrainedIncidences",
      pluralDisplayName: "constrainedIncidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidence,
    metadata: {
      apiName: "governingAxioms",
      displayName: "governingAxioms",
      pluralDisplayName: "governingAxioms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "axiomId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "incdbIncidenceGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "incdbIncidenceGraphGovernedRecords",
      displayName: "incdbIncidenceGraphGovernedRecords",
      pluralDisplayName: "incdbIncidenceGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidence,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "incdbIncidenceGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "incdbIncidenceGraphDomainItems",
      displayName: "incdbIncidenceGraphDomainItems",
      pluralDisplayName: "incdbIncidenceGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidence,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordNewIncidence = defineCreateObjectAction({
  objectType: objIncidence,
  apiName: "record-new-incidence",
  displayName: "Record New Incidence",
  description: "Create a new incidence linking a source node to a target node, emitting an event to the event stream and updating the world graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRef: reqStr(),
    targetRef: reqStr(),
    patternType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateDatalogPattern = defineCreateObjectAction({
  objectType: objDatalogPattern,
  apiName: "evaluate-datalog-pattern",
  displayName: "Evaluate Datalog Pattern",
  description: "Run a Datalog pattern against the current world graph state, producing matched incidences and updating the match count.",
  status: "active",
  parameterConfiguration: {
    patternId: reqStr(),
    patternBody: reqStr(),
    patternHead: reqStr(),
    isCoinductive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIndexVectorEmbedding = defineCreateObjectAction({
  objectType: objVectorEmbedding,
  apiName: "index-vector-embedding",
  displayName: "Index Vector Embedding",
  description: "Add a new vector embedding to the HNSW index with optional product quantization compression for approximate nearest-neighbor search.",
  status: "active",
  parameterConfiguration: {
    embeddingId: reqStr(),
    dimensionality: reqInt(),
    similarityScore: reqDbl(),
    hnswLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitEventStream = defineCreateObjectAction({
  objectType: objEventRecord,
  apiName: "commit-event-stream",
  displayName: "Commit Event Stream",
  description: "Commit a batch of pending events to the persistent event stream, triggering the event-sourced graph builder to apply state transitions.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    aggregateId: reqStr(),
    eventSequence: reqInt(),
    eventPayload: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCheckAxiomCompliance = defineCreateObjectAction({
  objectType: objTypeAxiom,
  apiName: "check-axiom-compliance",
  displayName: "Check Axiom Compliance",
  description: "Validate all incidences in the world graph against the specified axiom, incrementing violation count if any constraints are breached.",
  status: "active",
  parameterConfiguration: {
    axiomId: reqStr(),
    axiomCategory: reqStr(),
    axiomStatement: reqStr(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSnapshotWorldGraph = defineCreateObjectAction({
  objectType: objWorldGraph,
  apiName: "snapshot-world-graph",
  displayName: "Snapshot World Graph",
  description: "Create a consistent point-in-time snapshot of the world graph for rollback or bisimulation comparison.",
  status: "active",
  parameterConfiguration: {
    graphId: reqStr(),
    totalIncidenceCount: reqInt(),
    bisimulationClassCount: reqInt(),
    lastSnapshotTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
