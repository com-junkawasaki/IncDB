<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/IncDB — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-inc-db-v1`
- **Display Name**: Incidence Graph Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `incdbIncidenceGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `incdbIncidenceGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Incidence` (PK: `entityId`) — The fundamental primitive entity in IncDB. All structures (Type, Set, Category) are defined as patterns of Incidence. Incidence is the sole basic entity in the system.
- `WorldGraph` (PK: `graphId`) — The central graph structure that holds all incidences and their relationships. Designed around Rust's borrow checker for memory safety. Serves as the single source of truth for the
- `EventRecord` (PK: `eventId`) — An event-sourced record representing a state change in the world graph. Events are the append-only log that drives the event-sourced graph builder and entity state store.
- `VectorEmbedding` (PK: `embeddingId`) — A high-dimensional vector embedding used for semantic similarity search. Supports HNSW indexing and product quantization compression for efficient approximate nearest-neighbor retr
- `DatalogPattern` (PK: `patternId`) — A declarative query pattern expressed in Incidence Datalog. Patterns are matched against the world graph to derive new incidences or answer queries.
- `TypeAxiom` (PK: `axiomId`) — An axiom from the foundation layer that constrains how types, sets, and categories relate to each other. Axioms include internal logic rules, universe constraints, and witness cond
