import {
  STANDARD_OBJECT_FIELDS,
  STANDARD_OBJECTS,
} from 'twenty-shared/metadata';
import { MetadataReadability, MetadataWritability } from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';

import { type FlatObjectMetadata } from 'src/engine/metadata-modules/flat-object-metadata/types/flat-object-metadata.type';
import { computeTwentyStandardApplicationAllFlatEntityMaps } from 'src/engine/workspace-manager/twenty-standard-application/utils/twenty-standard-application-all-flat-entity-maps.constant';

const WORKSPACE_ID = '20202020-1111-4111-8111-111111111111';
const TWENTY_STANDARD_APPLICATION_ID = '20202020-2222-4222-8222-222222222222';
const NOW = '2024-01-01T00:00:00.000Z';

const INHERITED_STANDARD_OBJECT_PARENT_FIELDS = {
  attachment: STANDARD_OBJECT_FIELDS.attachment.targetNote,
  timelineActivity: STANDARD_OBJECT_FIELDS.timelineActivity.targetPerson,
  note: STANDARD_OBJECT_FIELDS.note.noteTargets,
  noteTarget: STANDARD_OBJECT_FIELDS.noteTarget.targetPerson,
  task: STANDARD_OBJECT_FIELDS.task.taskTargets,
  taskTarget: STANDARD_OBJECT_FIELDS.taskTarget.targetPerson,
  messageThreadTarget: STANDARD_OBJECT_FIELDS.messageThreadTarget.messageThread,
  calendarEventTarget: STANDARD_OBJECT_FIELDS.calendarEventTarget.calendarEvent,
  agentChatThreadTarget: STANDARD_OBJECT_FIELDS.agentChatThreadTarget.thread,
  agentChatThread: STANDARD_OBJECT_FIELDS.agentChatThread.workflowRun,
} as const;

describe('Standard object readability', () => {
  const { allFlatEntityMaps } =
    computeTwentyStandardApplicationAllFlatEntityMaps({
      now: NOW,
      workspaceId: WORKSPACE_ID,
      twentyStandardApplicationId: TWENTY_STANDARD_APPLICATION_ID,
    });

  const standardFlatObjectMetadatas = Object.values(
    allFlatEntityMaps.flatObjectMetadataMaps.byUniversalIdentifier,
  ).filter(isDefined);

  const findStandardFlatObjectMetadata = (
    objectName: keyof typeof STANDARD_OBJECTS,
  ): FlatObjectMetadata | undefined =>
    standardFlatObjectMetadatas.find(
      (flatObjectMetadata) =>
        flatObjectMetadata.universalIdentifier ===
        STANDARD_OBJECTS[objectName].universalIdentifier,
    );

  const inheritedObjectNames = Object.keys(
    INHERITED_STANDARD_OBJECT_PARENT_FIELDS,
  ) as (keyof typeof INHERITED_STANDARD_OBJECT_PARENT_FIELDS)[];

  const nonOpenObjectUniversalIdentifiers: string[] = [
    STANDARD_OBJECTS.agentMessage.universalIdentifier,
    STANDARD_OBJECTS.agentMessagePart.universalIdentifier,
    STANDARD_OBJECTS.agentTurn.universalIdentifier,
    STANDARD_OBJECTS.agentTurnEvaluation.universalIdentifier,

    STANDARD_OBJECTS.campaignDelivery.universalIdentifier,
    STANDARD_OBJECTS.messageSuppression.universalIdentifier,

    STANDARD_OBJECTS.recordShare.universalIdentifier,
    STANDARD_OBJECTS.workflowRun.universalIdentifier,
    STANDARD_OBJECTS.shortLink.universalIdentifier,
    ...inheritedObjectNames.map(
      (objectName) => STANDARD_OBJECTS[objectName].universalIdentifier,
    ),
  ];

  const otherStandardFlatObjectMetadatas = standardFlatObjectMetadatas.filter(
    (flatObjectMetadata) =>
      !nonOpenObjectUniversalIdentifiers.includes(
        flatObjectMetadata.universalIdentifier,
      ),
  );

  // workflowRun grants follow the core workflow's visibility, which does not live on the workspace workflow record
  it('declares workflowRun PRIVATE and leaves workflow and workflowVersion OPEN', () => {
    expect(findStandardFlatObjectMetadata('workflowRun')).toMatchObject({
      readability: MetadataReadability.PRIVATE,
    });
    expect(findStandardFlatObjectMetadata('workflow')).toMatchObject({
      readability: MetadataReadability.OPEN,
    });
    expect(findStandardFlatObjectMetadata('workflowVersion')).toMatchObject({
      readability: MetadataReadability.OPEN,
    });
  });

  it.each(['recordShare', 'shortLink'] as const)(
    'declares %s SYSTEM for readability and writability',
    (objectName) => {
      expect(findStandardFlatObjectMetadata(objectName)).toMatchObject({
        readability: MetadataReadability.SYSTEM,
        writability: MetadataWritability.SYSTEM,
      });
    },
  );

  // Inheriting from the record would reveal which private conversations are filed under it
  it.each(inheritedObjectNames)(
    'declares %s INHERITED from its parent field',
    (objectName) => {
      expect(findStandardFlatObjectMetadata(objectName)).toMatchObject({
        readability: MetadataReadability.INHERITED,
        readabilityParentFieldUniversalIdentifiers: [
          INHERITED_STANDARD_OBJECT_PARENT_FIELDS[objectName]
            .universalIdentifier,
        ],
      });
    },
  );

  it('leaves every other standard object OPEN for readability', () => {
    const readabilities = new Set(
      otherStandardFlatObjectMetadatas.map(
        (flatObjectMetadata) => flatObjectMetadata.readability,
      ),
    );

    expect(otherStandardFlatObjectMetadatas.length).toBeGreaterThan(0);
    expect([...readabilities]).toEqual([MetadataReadability.OPEN]);
  });
});
