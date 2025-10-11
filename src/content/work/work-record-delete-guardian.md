---
slug: "record-delete-guardian"
name: "Record Delete Guardian"
type: low-code
featuredImage: "img/cover_Record_Delete_Guardian_Banner_a5d1a6453e.png"
workphotos:
  - "img/Record_Delete_Guardian_Banner_a5d1a6453e.png"
  - "img/2_Entities_with_references_0eb8d8f6b0.png"
createdAt: "2024-06-11T17:33:05.802Z"
updatedAt: "2024-06-11T18:11:49.701Z"
---

Eliminate DELETE statement conflicts with Record Delete Guardian. This small library scans foreign key relations and looks up linked records. Based on the Outsystems MetaModel.

Key features:

- GetEntityRelations: Looks up entities that reference a given entity
- HasReferencedRecords: For a given record, checks foreign key relations and returns whether this record is referenced
- GetReferencedRecordCount: same as above, but lists what entities have referenced records and how many.
