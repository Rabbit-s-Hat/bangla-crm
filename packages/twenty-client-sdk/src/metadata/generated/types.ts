export default {
    "scalars": [
        1,
        2,
        3,
        5,
        7,
        8,
        14,
        15,
        16,
        21,
        23,
        25,
        26,
        27,
        28,
        30,
        31,
        38,
        39,
        40,
        41,
        44,
        46,
        54,
        56,
        58,
        60,
        63,
        66,
        67,
        68,
        69,
        70,
        72,
        73,
        74,
        76,
        77,
        84,
        87,
        89,
        93,
        94,
        97,
        98,
        100,
        103,
        104,
        116,
        131,
        135,
        137,
        138,
        141,
        148,
        151,
        152,
        156,
        159,
        161,
        172,
        177,
        184,
        185,
        192,
        197,
        200,
        218,
        228,
        229,
        231,
        236,
        239,
        276,
        283,
        291,
        292,
        293,
        295,
        296,
        297,
        298,
        299,
        300,
        301,
        311,
        312,
        315,
        349,
        359,
        361,
        362,
        363,
        364,
        366,
        368,
        375,
        402,
        522,
        526
    ],
    "types": {
        "ApiKey": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "expiresAt": [
                3
            ],
            "revokedAt": [
                3
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "role": [
                50
            ],
            "__typename": [
                1
            ]
        },
        "String": {},
        "UUID": {},
        "DateTime": {},
        "ApplicationRegistrationSummary": {
            "id": [
                2
            ],
            "latestAvailableVersion": [
                1
            ],
            "sourceType": [
                5
            ],
            "logoUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationRegistrationSourceType": {},
        "ApplicationVariable": {
            "id": [
                2
            ],
            "key": [
                1
            ],
            "value": [
                1
            ],
            "description": [
                1
            ],
            "label": [
                1
            ],
            "isSecret": [
                7
            ],
            "isDeprecated": [
                7
            ],
            "isRequired": [
                7
            ],
            "type": [
                1
            ],
            "options": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "Boolean": {},
        "JSON": {},
        "Agent": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "label": [
                1
            ],
            "icon": [
                1
            ],
            "description": [
                1
            ],
            "prompt": [
                1
            ],
            "modelId": [
                1
            ],
            "responseFormat": [
                8
            ],
            "roleId": [
                2
            ],
            "isCustom": [
                7
            ],
            "applicationId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "modelConfiguration": [
                8
            ],
            "evaluationInputs": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AuthToken": {
            "token": [
                1
            ],
            "expiresAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationTokenPair": {
            "applicationAccessToken": [
                10
            ],
            "applicationRefreshToken": [
                10
            ],
            "__typename": [
                1
            ]
        },
        "FrontComponent": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "sourceComponentPath": [
                1
            ],
            "builtComponentPath": [
                1
            ],
            "componentName": [
                1
            ],
            "builtComponentChecksum": [
                1
            ],
            "universalIdentifier": [
                2
            ],
            "applicationId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "isHeadless": [
                7
            ],
            "usesSdkClient": [
                7
            ],
            "applicationTokenPair": [
                11
            ],
            "applicationVariables": [
                8
            ],
            "frontComponentSharedDependenciesChecksum": [
                1
            ],
            "applicationName": [
                1
            ],
            "applicationGrantedCapabilities": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CommandMenuItem": {
            "id": [
                2
            ],
            "workflowVersionId": [
                2
            ],
            "coreWorkflowVersionId": [
                2
            ],
            "frontComponentId": [
                2
            ],
            "frontComponent": [
                12
            ],
            "engineComponentKey": [
                15
            ],
            "label": [
                1
            ],
            "icon": [
                1
            ],
            "shortLabel": [
                1
            ],
            "position": [
                14
            ],
            "isPinned": [
                7
            ],
            "availabilityType": [
                16
            ],
            "payload": [
                17
            ],
            "hotKeys": [
                1
            ],
            "conditionalAvailabilityExpression": [
                1
            ],
            "conditionalPinnedExpression": [
                1
            ],
            "availabilityObjectMetadataId": [
                2
            ],
            "navigationTargetObjectMetadataId": [
                2
            ],
            "pageLayoutId": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "applicationId": [
                2
            ],
            "isActive": [
                7
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "Float": {},
        "EngineComponentKey": {},
        "CommandMenuItemAvailabilityType": {},
        "CommandMenuItemPayload": {
            "on_PathCommandMenuItemPayload": [
                18
            ],
            "on_ObjectMetadataCommandMenuItemPayload": [
                19
            ],
            "__typename": [
                1
            ]
        },
        "PathCommandMenuItemPayload": {
            "path": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ObjectMetadataCommandMenuItemPayload": {
            "objectMetadataItemId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "SettingsMenuItem": {
            "id": [
                2
            ],
            "frontComponentId": [
                2
            ],
            "title": [
                1
            ],
            "icon": [
                1
            ],
            "position": [
                14
            ],
            "scope": [
                21
            ],
            "universalIdentifier": [
                2
            ],
            "applicationId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "SettingsMenuItemScope": {},
        "LogicFunction": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "runtime": [
                1
            ],
            "timeoutSeconds": [
                14
            ],
            "executionMode": [
                23
            ],
            "sourceHandlerPath": [
                1
            ],
            "handlerName": [
                1
            ],
            "cronTriggerSettings": [
                8
            ],
            "databaseEventTriggerSettings": [
                8
            ],
            "httpRouteTriggerSettings": [
                8
            ],
            "toolTriggerSettings": [
                8
            ],
            "workflowActionTriggerSettings": [
                8
            ],
            "applicationId": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "canRunOnDemand": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "LogicFunctionExecutionMode": {},
        "Object": {
            "id": [
                2
            ],
            "universalIdentifier": [
                1
            ],
            "nameSingular": [
                1
            ],
            "namePlural": [
                1
            ],
            "labelSingular": [
                1
            ],
            "labelPlural": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "shortcut": [
                1
            ],
            "color": [
                1
            ],
            "isRemote": [
                7
            ],
            "isActive": [
                7
            ],
            "isSystem": [
                7
            ],
            "isUIEditable": [
                7
            ],
            "isUICreatable": [
                7
            ],
            "isUIReadOnly": [
                7
            ],
            "isSearchable": [
                7
            ],
            "openRecordIn": [
                25
            ],
            "readability": [
                26
            ],
            "readabilityParentFieldUniversalIdentifiers": [
                2
            ],
            "sharingReach": [
                27
            ],
            "writability": [
                28
            ],
            "applicationId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "labelIdentifierFieldMetadataId": [
                2
            ],
            "imageIdentifierFieldMetadataId": [
                2
            ],
            "isLabelSyncedWithName": [
                7
            ],
            "duplicateCriteria": [
                1
            ],
            "fields": [
                243,
                {
                    "paging": [
                        29,
                        "CursorPaging!"
                    ],
                    "filter": [
                        32,
                        "FieldFilter!"
                    ]
                }
            ],
            "indexMetadatas": [
                244,
                {
                    "paging": [
                        29,
                        "CursorPaging!"
                    ],
                    "filter": [
                        35,
                        "IndexFilter!"
                    ]
                }
            ],
            "fieldsList": [
                230
            ],
            "indexMetadataList": [
                238
            ],
            "searchFieldMetadataList": [
                246
            ],
            "__typename": [
                1
            ]
        },
        "ObjectOpenRecordIn": {},
        "MetadataReadability": {},
        "ObjectSharingReach": {},
        "MetadataWritability": {},
        "CursorPaging": {
            "before": [
                31
            ],
            "after": [
                31
            ],
            "first": [
                30
            ],
            "last": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "Int": {},
        "ConnectionCursor": {},
        "FieldFilter": {
            "and": [
                32
            ],
            "or": [
                32
            ],
            "id": [
                33
            ],
            "isActive": [
                34
            ],
            "isSystem": [
                34
            ],
            "isUIEditable": [
                34
            ],
            "isUIReadOnly": [
                34
            ],
            "objectMetadataId": [
                33
            ],
            "__typename": [
                1
            ]
        },
        "UUIDFilterComparison": {
            "is": [
                7
            ],
            "isNot": [
                7
            ],
            "eq": [
                2
            ],
            "neq": [
                2
            ],
            "gt": [
                2
            ],
            "gte": [
                2
            ],
            "lt": [
                2
            ],
            "lte": [
                2
            ],
            "like": [
                2
            ],
            "notLike": [
                2
            ],
            "iLike": [
                2
            ],
            "notILike": [
                2
            ],
            "in": [
                2
            ],
            "notIn": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "BooleanFieldComparison": {
            "is": [
                7
            ],
            "isNot": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "IndexFilter": {
            "and": [
                35
            ],
            "or": [
                35
            ],
            "id": [
                33
            ],
            "isCustom": [
                34
            ],
            "__typename": [
                1
            ]
        },
        "FullName": {
            "firstName": [
                1
            ],
            "lastName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceMember": {
            "id": [
                2
            ],
            "name": [
                36
            ],
            "userEmail": [
                1
            ],
            "colorScheme": [
                1
            ],
            "uiScale": [
                1
            ],
            "openRecordIn": [
                38
            ],
            "avatarUrl": [
                1
            ],
            "locale": [
                1
            ],
            "calendarStartDay": [
                30
            ],
            "timeZone": [
                1
            ],
            "dateFormat": [
                39
            ],
            "timeFormat": [
                40
            ],
            "roles": [
                50
            ],
            "userId": [
                2
            ],
            "userWorkspaceId": [
                2
            ],
            "numberFormat": [
                41
            ],
            "__typename": [
                1
            ]
        },
        "OpenRecordIn": {},
        "WorkspaceMemberDateFormatEnum": {},
        "WorkspaceMemberTimeFormatEnum": {},
        "WorkspaceMemberNumberFormatEnum": {},
        "FieldPermission": {
            "id": [
                2
            ],
            "objectMetadataId": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "roleId": [
                2
            ],
            "canReadFieldValue": [
                7
            ],
            "canUpdateFieldValue": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "RowLevelPermissionPredicateGroup": {
            "id": [
                1
            ],
            "parentRowLevelPermissionPredicateGroupId": [
                1
            ],
            "logicalOperator": [
                44
            ],
            "positionInRowLevelPermissionPredicateGroup": [
                14
            ],
            "roleId": [
                1
            ],
            "objectMetadataId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RowLevelPermissionPredicateGroupLogicalOperator": {},
        "RowLevelPermissionPredicate": {
            "id": [
                1
            ],
            "fieldMetadataId": [
                1
            ],
            "objectMetadataId": [
                1
            ],
            "operand": [
                46
            ],
            "subFieldName": [
                1
            ],
            "workspaceMemberFieldMetadataId": [
                1
            ],
            "workspaceMemberSubFieldName": [
                1
            ],
            "rowLevelPermissionPredicateGroupId": [
                1
            ],
            "positionInRowLevelPermissionPredicateGroup": [
                14
            ],
            "roleId": [
                1
            ],
            "value": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "RowLevelPermissionPredicateOperand": {},
        "ObjectPermission": {
            "objectMetadataId": [
                2
            ],
            "canReadObjectRecords": [
                7
            ],
            "canUpdateObjectRecords": [
                7
            ],
            "canSoftDeleteObjectRecords": [
                7
            ],
            "canDestroyObjectRecords": [
                7
            ],
            "restrictedFields": [
                8
            ],
            "rowLevelPermissionPredicates": [
                45
            ],
            "rowLevelPermissionPredicateGroups": [
                43
            ],
            "__typename": [
                1
            ]
        },
        "RolePermissionFlag": {
            "id": [
                2
            ],
            "roleId": [
                2
            ],
            "flag": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ApiKeyForRole": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "expiresAt": [
                3
            ],
            "revokedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "Role": {
            "id": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "isEditable": [
                7
            ],
            "canBeAssignedToUsers": [
                7
            ],
            "canBeAssignedToAgents": [
                7
            ],
            "canBeAssignedToApiKeys": [
                7
            ],
            "workspaceMembers": [
                37
            ],
            "agents": [
                9
            ],
            "apiKeys": [
                49
            ],
            "canUpdateAllSettings": [
                7
            ],
            "canAccessAllTools": [
                7
            ],
            "canReadAllObjectRecords": [
                7
            ],
            "canUpdateAllObjectRecords": [
                7
            ],
            "canSoftDeleteAllObjectRecords": [
                7
            ],
            "canDestroyAllObjectRecords": [
                7
            ],
            "permissionFlags": [
                48
            ],
            "objectPermissions": [
                47
            ],
            "fieldPermissions": [
                42
            ],
            "rowLevelPermissionPredicates": [
                45
            ],
            "rowLevelPermissionPredicateGroups": [
                43
            ],
            "__typename": [
                1
            ]
        },
        "Application": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "logoFileId": [
                2
            ],
            "version": [
                1
            ],
            "universalIdentifier": [
                1
            ],
            "packageJsonChecksum": [
                1
            ],
            "packageJsonFileId": [
                2
            ],
            "yarnLockChecksum": [
                1
            ],
            "yarnLockFileId": [
                2
            ],
            "availablePackages": [
                8
            ],
            "applicationRegistrationId": [
                2
            ],
            "canBeUninstalled": [
                7
            ],
            "autoUpgrade": [
                7
            ],
            "defaultRoleId": [
                1
            ],
            "settingsCustomTabFrontComponentId": [
                2
            ],
            "healthCheckLogicFunctionId": [
                2
            ],
            "defaultLogicFunctionRole": [
                50
            ],
            "agents": [
                9
            ],
            "frontComponents": [
                12
            ],
            "commandMenuItems": [
                13
            ],
            "settingsMenuItems": [
                20
            ],
            "logicFunctions": [
                22
            ],
            "objects": [
                24
            ],
            "applicationVariables": [
                6
            ],
            "applicationRegistration": [
                4
            ],
            "logoUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "TwoFactorAuthenticationMethodSummary": {
            "twoFactorAuthenticationMethodId": [
                2
            ],
            "status": [
                1
            ],
            "strategy": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UserWorkspace": {
            "id": [
                2
            ],
            "user": [
                75
            ],
            "userId": [
                2
            ],
            "locale": [
                1
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "deletedAt": [
                3
            ],
            "permissionFlags": [
                54
            ],
            "objectPermissions": [
                47
            ],
            "objectsPermissions": [
                47
            ],
            "twoFactorAuthenticationMethodSummary": [
                52
            ],
            "isImpersonating": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "PermissionFlagType": {},
        "ViewField": {
            "id": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "applicationId": [
                2
            ],
            "isSystemSideEffect": [
                7
            ],
            "fieldMetadataId": [
                2
            ],
            "isVisible": [
                7
            ],
            "size": [
                14
            ],
            "position": [
                14
            ],
            "aggregateOperation": [
                56
            ],
            "viewId": [
                2
            ],
            "viewFieldGroupId": [
                2
            ],
            "workspaceId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "isActive": [
                7
            ],
            "deletedAt": [
                3
            ],
            "isOverridden": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "AggregateOperations": {},
        "ViewFilterGroup": {
            "id": [
                2
            ],
            "parentViewFilterGroupId": [
                2
            ],
            "logicalOperator": [
                58
            ],
            "positionInViewFilterGroup": [
                14
            ],
            "viewId": [
                2
            ],
            "workspaceId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "deletedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "ViewFilterGroupLogicalOperator": {},
        "ViewFilter": {
            "id": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "operand": [
                60
            ],
            "value": [
                8
            ],
            "viewFilterGroupId": [
                2
            ],
            "positionInViewFilterGroup": [
                14
            ],
            "subFieldName": [
                1
            ],
            "relationTargetFieldMetadataId": [
                2
            ],
            "viewId": [
                2
            ],
            "workspaceId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "deletedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "ViewFilterOperand": {},
        "ViewGroup": {
            "id": [
                2
            ],
            "isVisible": [
                7
            ],
            "fieldValue": [
                1
            ],
            "position": [
                14
            ],
            "viewId": [
                2
            ],
            "workspaceId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "deletedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "ViewSort": {
            "id": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "direction": [
                63
            ],
            "subFieldName": [
                1
            ],
            "viewId": [
                2
            ],
            "workspaceId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "deletedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "ViewSortDirection": {},
        "ViewFieldGroup": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "position": [
                14
            ],
            "isVisible": [
                7
            ],
            "viewId": [
                2
            ],
            "workspaceId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "isActive": [
                7
            ],
            "deletedAt": [
                3
            ],
            "viewFields": [
                55
            ],
            "isOverridden": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "View": {
            "id": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "applicationId": [
                2
            ],
            "isSystemSideEffect": [
                7
            ],
            "name": [
                1
            ],
            "objectMetadataId": [
                2
            ],
            "type": [
                66
            ],
            "key": [
                67
            ],
            "icon": [
                1
            ],
            "position": [
                14
            ],
            "isCompact": [
                7
            ],
            "isCustom": [
                7
            ],
            "openRecordIn": [
                68
            ],
            "kanbanAggregateOperation": [
                56
            ],
            "kanbanAggregateOperationFieldMetadataId": [
                2
            ],
            "mainGroupByFieldMetadataId": [
                2
            ],
            "shouldHideEmptyGroups": [
                7
            ],
            "kanbanColumnWidth": [
                30
            ],
            "groupLoadLimit": [
                30
            ],
            "calendarFieldMetadataId": [
                2
            ],
            "calendarEndFieldMetadataId": [
                2
            ],
            "workspaceId": [
                2
            ],
            "anyFieldFilterValue": [
                1
            ],
            "calendarLayout": [
                69
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "deletedAt": [
                3
            ],
            "viewFields": [
                55
            ],
            "viewFilters": [
                59
            ],
            "viewFilterGroups": [
                57
            ],
            "viewSorts": [
                62
            ],
            "viewGroups": [
                61
            ],
            "viewFieldGroups": [
                64
            ],
            "visibility": [
                70
            ],
            "createdByUserWorkspaceId": [
                2
            ],
            "isActive": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "ViewType": {},
        "ViewKey": {},
        "ViewOpenRecordIn": {},
        "ViewCalendarLayout": {},
        "ViewVisibility": {},
        "Workspace": {
            "id": [
                2
            ],
            "displayName": [
                1
            ],
            "logo": [
                1
            ],
            "logoFileId": [
                2
            ],
            "inviteHash": [
                1
            ],
            "deletedAt": [
                3
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "allowImpersonation": [
                7
            ],
            "isPublicInviteLinkEnabled": [
                7
            ],
            "isCampaignClickTrackingEnabled": [
                7
            ],
            "isCampaignOpenTrackingEnabled": [
                7
            ],
            "workspaceDiscoverability": [
                72
            ],
            "trashRetentionDays": [
                14
            ],
            "eventLogRetentionDays": [
                14
            ],
            "workspaceMembersCount": [
                14
            ],
            "activationStatus": [
                73
            ],
            "views": [
                65
            ],
            "viewFields": [
                55
            ],
            "viewFilters": [
                59
            ],
            "viewFilterGroups": [
                57
            ],
            "viewGroups": [
                61
            ],
            "viewSorts": [
                62
            ],
            "metadataVersion": [
                14
            ],
            "databaseSchema": [
                1
            ],
            "subdomain": [
                1
            ],
            "customDomain": [
                1
            ],
            "isGoogleAuthEnabled": [
                7
            ],
            "isGoogleAuthBypassEnabled": [
                7
            ],
            "isTwoFactorAuthenticationEnforced": [
                7
            ],
            "isPasswordAuthEnabled": [
                7
            ],
            "isPasswordAuthBypassEnabled": [
                7
            ],
            "isMicrosoftAuthEnabled": [
                7
            ],
            "isMicrosoftAuthBypassEnabled": [
                7
            ],
            "isCustomDomainEnabled": [
                7
            ],
            "isInternalMessagesImportEnabled": [
                7
            ],
            "allowedIframeOrigins": [
                1
            ],
            "editableProfileFields": [
                1
            ],
            "defaultRole": [
                50
            ],
            "aiChatModelTier": [
                74
            ],
            "aiAgentModelTier": [
                74
            ],
            "isAutoModelSelectionEnabled": [
                7
            ],
            "aiModelIdByTier": [
                8
            ],
            "aiEvaluationModelId": [
                1
            ],
            "aiAdditionalInstructions": [
                1
            ],
            "workspaceCustomApplication": [
                51
            ],
            "featureFlags": [
                176
            ],
            "installedApplications": [
                51
            ],
            "hasValidSignedEnterpriseKey": [
                7
            ],
            "hasValidEnterpriseValidityToken": [
                7
            ],
            "workspaceUrls": [
                178
            ],
            "workspaceCustomApplicationId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceDiscoverability": {},
        "WorkspaceActivationStatus": {},
        "AiModelTier": {},
        "User": {
            "id": [
                2
            ],
            "firstName": [
                1
            ],
            "lastName": [
                1
            ],
            "email": [
                1
            ],
            "isEmailVerified": [
                7
            ],
            "disabled": [
                7
            ],
            "canImpersonate": [
                7
            ],
            "canAccessFullAdminPanel": [
                7
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "deletedAt": [
                3
            ],
            "locale": [
                1
            ],
            "workspaceMember": [
                37
            ],
            "userWorkspaces": [
                53
            ],
            "onboardingStatus": [
                76
            ],
            "previousOnboardingStatus": [
                76
            ],
            "currentWorkspace": [
                71
            ],
            "currentUserWorkspace": [
                53
            ],
            "userVars": [
                77
            ],
            "workspaceMembers": [
                37
            ],
            "deletedWorkspaceMembers": [
                215
            ],
            "hasPassword": [
                7
            ],
            "supportUserHash": [
                1
            ],
            "isWorkspaceCreator": [
                7
            ],
            "workspaces": [
                53
            ],
            "availableWorkspaces": [
                214
            ],
            "__typename": [
                1
            ]
        },
        "OnboardingStatus": {},
        "JSONObject": {},
        "ApplicationRegistration": {
            "id": [
                2
            ],
            "universalIdentifier": [
                1
            ],
            "name": [
                1
            ],
            "oAuthClientId": [
                1
            ],
            "oAuthRedirectUris": [
                1
            ],
            "oAuthScopes": [
                1
            ],
            "ownerWorkspaceId": [
                2
            ],
            "sourceType": [
                5
            ],
            "sourcePackage": [
                1
            ],
            "latestAvailableVersion": [
                1
            ],
            "isListed": [
                7
            ],
            "isVetted": [
                7
            ],
            "isPreInstalled": [
                7
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "isConfigured": [
                7
            ],
            "logoUrl": [
                1
            ],
            "galleryImagesUrls": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SdkClientChecksums": {
            "core": [
                1
            ],
            "metadata": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RatioAggregateConfig": {
            "fieldMetadataId": [
                2
            ],
            "optionValue": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RichTextBody": {
            "blocknote": [
                1
            ],
            "markdown": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GridPosition": {
            "row": [
                14
            ],
            "column": [
                14
            ],
            "rowSpan": [
                14
            ],
            "columnSpan": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "PageLayoutWidget": {
            "id": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "isSystemSideEffect": [
                7
            ],
            "applicationId": [
                2
            ],
            "pageLayoutTabId": [
                2
            ],
            "title": [
                1
            ],
            "type": [
                84
            ],
            "objectMetadataId": [
                2
            ],
            "gridPosition": [
                82
            ],
            "position": [
                85
            ],
            "configuration": [
                91
            ],
            "conditionalDisplay": [
                8
            ],
            "conditionalAvailabilityExpression": [
                1
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "isActive": [
                7
            ],
            "deletedAt": [
                3
            ],
            "isOverridden": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "WidgetType": {},
        "PageLayoutWidgetPosition": {
            "on_PageLayoutWidgetGridPosition": [
                86
            ],
            "on_PageLayoutWidgetVerticalListPosition": [
                88
            ],
            "on_PageLayoutWidgetCanvasPosition": [
                90
            ],
            "__typename": [
                1
            ]
        },
        "PageLayoutWidgetGridPosition": {
            "layoutMode": [
                87
            ],
            "row": [
                30
            ],
            "column": [
                30
            ],
            "rowSpan": [
                30
            ],
            "columnSpan": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "PageLayoutTabLayoutMode": {},
        "PageLayoutWidgetVerticalListPosition": {
            "layoutMode": [
                87
            ],
            "index": [
                30
            ],
            "heightBehavior": [
                89
            ],
            "__typename": [
                1
            ]
        },
        "PageLayoutWidgetVerticalListHeightBehavior": {},
        "PageLayoutWidgetCanvasPosition": {
            "layoutMode": [
                87
            ],
            "__typename": [
                1
            ]
        },
        "WidgetConfiguration": {
            "on_AggregateChartConfiguration": [
                92
            ],
            "on_StandaloneRichTextConfiguration": [
                95
            ],
            "on_PieChartConfiguration": [
                96
            ],
            "on_LineChartConfiguration": [
                99
            ],
            "on_IframeConfiguration": [
                101
            ],
            "on_BarChartConfiguration": [
                102
            ],
            "on_CalendarConfiguration": [
                105
            ],
            "on_FrontComponentConfiguration": [
                106
            ],
            "on_EmailsConfiguration": [
                107
            ],
            "on_EmailThreadConfiguration": [
                108
            ],
            "on_CallRecordingSummaryConfiguration": [
                109
            ],
            "on_CallRecordingTranscriptConfiguration": [
                110
            ],
            "on_ChatThreadsConfiguration": [
                111
            ],
            "on_ChatConfiguration": [
                112
            ],
            "on_MessageCampaignBodyConfiguration": [
                113
            ],
            "on_MessageCampaignDetailsConfiguration": [
                114
            ],
            "on_FieldConfiguration": [
                115
            ],
            "on_FieldRichTextConfiguration": [
                117
            ],
            "on_FieldsConfiguration": [
                118
            ],
            "on_FormFieldConfiguration": [
                119
            ],
            "on_FilesConfiguration": [
                120
            ],
            "on_NotesConfiguration": [
                121
            ],
            "on_TasksConfiguration": [
                122
            ],
            "on_TimelineConfiguration": [
                123
            ],
            "on_ViewConfiguration": [
                124
            ],
            "on_RecordTableConfiguration": [
                125
            ],
            "on_WorkflowConfiguration": [
                126
            ],
            "on_WorkflowRunConfiguration": [
                127
            ],
            "on_WorkflowVersionConfiguration": [
                128
            ],
            "__typename": [
                1
            ]
        },
        "AggregateChartConfiguration": {
            "configurationType": [
                93
            ],
            "aggregateFieldMetadataId": [
                2
            ],
            "aggregateOperation": [
                56
            ],
            "label": [
                1
            ],
            "displayDataLabel": [
                7
            ],
            "numberFormat": [
                94
            ],
            "description": [
                1
            ],
            "filter": [
                8
            ],
            "timezone": [
                1
            ],
            "firstDayOfTheWeek": [
                30
            ],
            "prefix": [
                1
            ],
            "suffix": [
                1
            ],
            "ratioAggregateConfig": [
                80
            ],
            "__typename": [
                1
            ]
        },
        "WidgetConfigurationType": {},
        "ChartNumberFormat": {},
        "StandaloneRichTextConfiguration": {
            "configurationType": [
                93
            ],
            "body": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "PieChartConfiguration": {
            "configurationType": [
                93
            ],
            "aggregateFieldMetadataId": [
                2
            ],
            "aggregateOperation": [
                56
            ],
            "groupByFieldMetadataId": [
                2
            ],
            "groupBySubFieldName": [
                1
            ],
            "dateGranularity": [
                97
            ],
            "orderBy": [
                98
            ],
            "manualSortOrder": [
                1
            ],
            "displayDataLabel": [
                7
            ],
            "showCenterMetric": [
                7
            ],
            "displayLegend": [
                7
            ],
            "hideEmptyCategory": [
                7
            ],
            "numberFormat": [
                94
            ],
            "splitMultiValueFields": [
                7
            ],
            "description": [
                1
            ],
            "color": [
                1
            ],
            "filter": [
                8
            ],
            "timezone": [
                1
            ],
            "firstDayOfTheWeek": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "ObjectRecordGroupByDateGranularity": {},
        "GraphOrderBy": {},
        "LineChartConfiguration": {
            "configurationType": [
                93
            ],
            "aggregateFieldMetadataId": [
                2
            ],
            "aggregateOperation": [
                56
            ],
            "primaryAxisGroupByFieldMetadataId": [
                2
            ],
            "primaryAxisGroupBySubFieldName": [
                1
            ],
            "primaryAxisDateGranularity": [
                97
            ],
            "primaryAxisOrderBy": [
                98
            ],
            "primaryAxisManualSortOrder": [
                1
            ],
            "secondaryAxisGroupByFieldMetadataId": [
                2
            ],
            "secondaryAxisGroupBySubFieldName": [
                1
            ],
            "secondaryAxisGroupByDateGranularity": [
                97
            ],
            "secondaryAxisOrderBy": [
                98
            ],
            "secondaryAxisManualSortOrder": [
                1
            ],
            "omitNullValues": [
                7
            ],
            "splitMultiValueFields": [
                7
            ],
            "axisNameDisplay": [
                100
            ],
            "displayDataLabel": [
                7
            ],
            "displayLegend": [
                7
            ],
            "numberFormat": [
                94
            ],
            "rangeMin": [
                14
            ],
            "rangeMax": [
                14
            ],
            "description": [
                1
            ],
            "color": [
                1
            ],
            "filter": [
                8
            ],
            "isStacked": [
                7
            ],
            "isCumulative": [
                7
            ],
            "timezone": [
                1
            ],
            "firstDayOfTheWeek": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "AxisNameDisplay": {},
        "IframeConfiguration": {
            "configurationType": [
                93
            ],
            "url": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "BarChartConfiguration": {
            "configurationType": [
                93
            ],
            "aggregateFieldMetadataId": [
                2
            ],
            "aggregateOperation": [
                56
            ],
            "primaryAxisGroupByFieldMetadataId": [
                2
            ],
            "primaryAxisGroupBySubFieldName": [
                1
            ],
            "primaryAxisDateGranularity": [
                97
            ],
            "primaryAxisOrderBy": [
                98
            ],
            "primaryAxisManualSortOrder": [
                1
            ],
            "secondaryAxisGroupByFieldMetadataId": [
                2
            ],
            "secondaryAxisGroupBySubFieldName": [
                1
            ],
            "secondaryAxisGroupByDateGranularity": [
                97
            ],
            "secondaryAxisOrderBy": [
                98
            ],
            "secondaryAxisManualSortOrder": [
                1
            ],
            "omitNullValues": [
                7
            ],
            "splitMultiValueFields": [
                7
            ],
            "axisNameDisplay": [
                100
            ],
            "displayDataLabel": [
                7
            ],
            "displayLegend": [
                7
            ],
            "numberFormat": [
                94
            ],
            "rangeMin": [
                14
            ],
            "rangeMax": [
                14
            ],
            "description": [
                1
            ],
            "color": [
                1
            ],
            "filter": [
                8
            ],
            "groupMode": [
                103
            ],
            "layout": [
                104
            ],
            "isCumulative": [
                7
            ],
            "timezone": [
                1
            ],
            "firstDayOfTheWeek": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "BarChartGroupMode": {},
        "BarChartLayout": {},
        "CalendarConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "FrontComponentConfiguration": {
            "configurationType": [
                93
            ],
            "frontComponentId": [
                2
            ],
            "headerCommandMenuItemUniversalIdentifiers": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "EmailsConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "EmailThreadConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "CallRecordingSummaryConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "CallRecordingTranscriptConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "ChatThreadsConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "ChatConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "MessageCampaignBodyConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "MessageCampaignDetailsConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "FieldConfiguration": {
            "configurationType": [
                93
            ],
            "fieldMetadataId": [
                1
            ],
            "fieldDisplayMode": [
                116
            ],
            "viewId": [
                1
            ],
            "nestedRelationFieldMetadataId": [
                1
            ],
            "isUIEditable": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "FieldDisplayMode": {},
        "FieldRichTextConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "FieldsConfiguration": {
            "configurationType": [
                93
            ],
            "viewId": [
                1
            ],
            "newFieldDefaultVisibility": [
                7
            ],
            "shouldAllowUserToSeeHiddenFields": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "FormFieldConfiguration": {
            "configurationType": [
                93
            ],
            "fieldMetadataId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "FilesConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "NotesConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "TasksConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "TimelineConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "ViewConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "RecordTableConfiguration": {
            "configurationType": [
                93
            ],
            "viewId": [
                1
            ],
            "recordLimit": [
                30
            ],
            "isUIEditable": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "WorkflowConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "WorkflowRunConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "WorkflowVersionConfiguration": {
            "configurationType": [
                93
            ],
            "__typename": [
                1
            ]
        },
        "PageLayoutTab": {
            "id": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "isSystemSideEffect": [
                7
            ],
            "applicationId": [
                2
            ],
            "title": [
                1
            ],
            "position": [
                14
            ],
            "pageLayoutId": [
                2
            ],
            "widgets": [
                83
            ],
            "icon": [
                1
            ],
            "layoutMode": [
                87
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "isActive": [
                7
            ],
            "deletedAt": [
                3
            ],
            "isOverridden": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "PageLayout": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "type": [
                131
            ],
            "objectMetadataId": [
                2
            ],
            "tabs": [
                129
            ],
            "defaultTabToFocusOnMobileAndSidePanelId": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "applicationId": [
                2
            ],
            "isSystemSideEffect": [
                7
            ],
            "isFirstTabPinned": [
                7
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "deletedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "PageLayoutType": {},
        "ApplicationConnectionProviderOAuthConfig": {
            "scopes": [
                1
            ],
            "isClientCredentialsConfigured": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationConnectionProvider": {
            "id": [
                2
            ],
            "applicationId": [
                1
            ],
            "type": [
                1
            ],
            "name": [
                1
            ],
            "displayName": [
                1
            ],
            "oauth": [
                132
            ],
            "logoUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "LogicFunctionExecutionResult": {
            "data": [
                8
            ],
            "logs": [
                1
            ],
            "duration": [
                14
            ],
            "status": [
                135
            ],
            "error": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "LogicFunctionExecutionStatus": {},
        "UsageQuotaDefinition": {
            "resourceType": [
                137
            ],
            "limitKind": [
                1
            ],
            "allowedOperationTypes": [
                138
            ],
            "allowedSpenderTypes": [
                1
            ],
            "allowedMeters": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UsageResourceType": {},
        "UsageOperationType": {},
        "UsageQuotaDefinitions": {
            "definitions": [
                136
            ],
            "isIntraWorkspaceLimitEntitled": [
                7
            ],
            "hasAllowancePeriod": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "UsageQuotaWithConsumption": {
            "id": [
                2
            ],
            "resourceType": [
                137
            ],
            "operationType": [
                138
            ],
            "spenderType": [
                1
            ],
            "spenderId": [
                1
            ],
            "spenderLabel": [
                1
            ],
            "periodUnit": [
                1
            ],
            "meter": [
                1
            ],
            "limitValue": [
                141
            ],
            "isEnforced": [
                7
            ],
            "consumedValue": [
                141
            ],
            "remainingValue": [
                141
            ],
            "periodStart": [
                3
            ],
            "periodEnd": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "BigInt": {},
        "UsageQuotaScopeConsumption": {
            "consumedValue": [
                141
            ],
            "periodStart": [
                3
            ],
            "periodEnd": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "UsageLimit": {
            "id": [
                2
            ],
            "resourceType": [
                137
            ],
            "operationType": [
                138
            ],
            "spenderType": [
                1
            ],
            "spenderId": [
                1
            ],
            "limitKind": [
                1
            ],
            "periodCount": [
                30
            ],
            "periodUnit": [
                1
            ],
            "meter": [
                1
            ],
            "limitValue": [
                141
            ],
            "burstValue": [
                141
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "FileWithSignedUrl": {
            "id": [
                2
            ],
            "path": [
                1
            ],
            "size": [
                14
            ],
            "createdAt": [
                3
            ],
            "url": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "FileUploadTarget": {
            "fileId": [
                2
            ],
            "uploadUrl": [
                1
            ],
            "contentType": [
                1
            ],
            "expiresAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "RecordIdentifier": {
            "id": [
                2
            ],
            "labelIdentifier": [
                1
            ],
            "imageIdentifier": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "NavigationMenuItem": {
            "id": [
                2
            ],
            "userWorkspaceId": [
                2
            ],
            "targetRecordId": [
                2
            ],
            "targetObjectMetadataId": [
                2
            ],
            "viewId": [
                2
            ],
            "type": [
                148
            ],
            "name": [
                1
            ],
            "link": [
                1
            ],
            "icon": [
                1
            ],
            "color": [
                1
            ],
            "folderId": [
                2
            ],
            "pageLayoutId": [
                2
            ],
            "position": [
                14
            ],
            "applicationId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "targetRecordIdentifier": [
                146
            ],
            "__typename": [
                1
            ]
        },
        "NavigationMenuItemType": {},
        "RecordPermissionsDTO": {
            "canRead": [
                7
            ],
            "canUpdate": [
                7
            ],
            "canDelete": [
                7
            ],
            "canSoftDelete": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "RecordSharingGrantDTO": {
            "id": [
                151
            ],
            "principalType": [
                1
            ],
            "principalId": [
                2
            ],
            "accessLevel": [
                152
            ],
            "rowCause": [
                1
            ],
            "canRoleRead": [
                7
            ],
            "canRoleUpdate": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "ID": {},
        "RecordShareAccessLevel": {},
        "RecordSharingRoleDTO": {
            "id": [
                2
            ],
            "label": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RecordSharingDTO": {
            "viewerAccessLevel": [
                152
            ],
            "permissions": [
                149
            ],
            "isEnabled": [
                7
            ],
            "hasInheritedAccess": [
                7
            ],
            "isOpenByDefault": [
                7
            ],
            "generalAccessLevel": [
                152
            ],
            "isGeneralAccessDefault": [
                7
            ],
            "sharingReach": [
                27
            ],
            "roles": [
                153
            ],
            "shares": [
                150
            ],
            "__typename": [
                1
            ]
        },
        "JobStatus": {
            "jobId": [
                1
            ],
            "state": [
                156
            ],
            "attemptsMade": [
                30
            ],
            "failedReason": [
                1
            ],
            "enqueuedAt": [
                14
            ],
            "startedAt": [
                14
            ],
            "finishedAt": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "JobState": {},
        "ObjectRecordEventProperties": {
            "updatedFields": [
                1
            ],
            "before": [
                8
            ],
            "after": [
                8
            ],
            "diff": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "MetadataEvent": {
            "type": [
                159
            ],
            "metadataName": [
                1
            ],
            "recordId": [
                1
            ],
            "properties": [
                157
            ],
            "updatedCollectionHash": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "MetadataEventAction": {},
        "ObjectRecordEvent": {
            "action": [
                161
            ],
            "objectNameSingular": [
                1
            ],
            "recordId": [
                1
            ],
            "userId": [
                1
            ],
            "workspaceMemberId": [
                1
            ],
            "properties": [
                157
            ],
            "__typename": [
                1
            ]
        },
        "DatabaseEventAction": {},
        "ObjectRecordEventWithQueryIds": {
            "queryIds": [
                1
            ],
            "objectRecordEvent": [
                160
            ],
            "__typename": [
                1
            ]
        },
        "EventSubscription": {
            "eventStreamId": [
                1
            ],
            "objectRecordEventsWithQueryIds": [
                162
            ],
            "metadataEvents": [
                158
            ],
            "queueJobEvents": [
                155
            ],
            "__typename": [
                1
            ]
        },
        "UserSession": {
            "id": [
                2
            ],
            "workspaceId": [
                2
            ],
            "authProvider": [
                1
            ],
            "isImpersonating": [
                7
            ],
            "userAgent": [
                1
            ],
            "ipAddress": [
                1
            ],
            "createdAt": [
                3
            ],
            "lastActiveAt": [
                3
            ],
            "expiresAt": [
                3
            ],
            "isCurrent": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "ApprovedAccessDomain": {
            "id": [
                2
            ],
            "domain": [
                1
            ],
            "isValidated": [
                7
            ],
            "createdAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "InviteSuggestion": {
            "email": [
                1
            ],
            "displayName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "OnboardingStepNavigation": {
            "onboardingStatus": [
                76
            ],
            "previousOnboardingStatus": [
                76
            ],
            "__typename": [
                1
            ]
        },
        "OnboardingStepSuccess": {
            "success": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceInvitation": {
            "id": [
                2
            ],
            "email": [
                1
            ],
            "roleId": [
                2
            ],
            "expiresAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "SendInvitations": {
            "success": [
                7
            ],
            "errors": [
                1
            ],
            "result": [
                169
            ],
            "__typename": [
                1
            ]
        },
        "PublicConnectionParametersOutput": {
            "host": [
                1
            ],
            "port": [
                14
            ],
            "username": [
                1
            ],
            "connectionSecurity": [
                172
            ],
            "__typename": [
                1
            ]
        },
        "EmailConnectionSecurity": {},
        "PublicImapSmtpCaldavConnectionParameters": {
            "IMAP": [
                171
            ],
            "SMTP": [
                171
            ],
            "CALDAV": [
                171
            ],
            "__typename": [
                1
            ]
        },
        "ConnectedAccountPublicDTO": {
            "id": [
                2
            ],
            "handle": [
                1
            ],
            "provider": [
                1
            ],
            "lastCredentialsRefreshedAt": [
                3
            ],
            "authFailedAt": [
                3
            ],
            "authFailedReason": [
                1
            ],
            "archivedAt": [
                3
            ],
            "handleAliases": [
                1
            ],
            "scopes": [
                1
            ],
            "lastSignedInAt": [
                3
            ],
            "userWorkspaceId": [
                2
            ],
            "connectionProviderId": [
                2
            ],
            "applicationId": [
                2
            ],
            "name": [
                1
            ],
            "visibility": [
                1
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "connectionParameters": [
                173
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationConnectedAccountDTO": {
            "id": [
                2
            ],
            "handle": [
                1
            ],
            "provider": [
                1
            ],
            "lastCredentialsRefreshedAt": [
                3
            ],
            "authFailedAt": [
                3
            ],
            "authFailedReason": [
                1
            ],
            "archivedAt": [
                3
            ],
            "handleAliases": [
                1
            ],
            "scopes": [
                1
            ],
            "lastSignedInAt": [
                3
            ],
            "userWorkspaceId": [
                2
            ],
            "connectionProviderId": [
                2
            ],
            "applicationId": [
                2
            ],
            "name": [
                1
            ],
            "visibility": [
                1
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "connectionParameters": [
                173
            ],
            "isOwnedByCurrentUser": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "FeatureFlag": {
            "key": [
                177
            ],
            "value": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "FeatureFlagKey": {},
        "WorkspaceUrls": {
            "customUrl": [
                1
            ],
            "subdomainUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationRegistrationVariable": {
            "id": [
                2
            ],
            "key": [
                1
            ],
            "value": [
                1
            ],
            "description": [
                1
            ],
            "isSecret": [
                7
            ],
            "isRequired": [
                7
            ],
            "isDeprecated": [
                7
            ],
            "isFilled": [
                7
            ],
            "type": [
                1
            ],
            "options": [
                8
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "VersionDistributionEntry": {
            "version": [
                1
            ],
            "count": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationRegistrationStats": {
            "activeInstalls": [
                30
            ],
            "suspendedInstalls": [
                30
            ],
            "mostInstalledVersion": [
                1
            ],
            "versionDistribution": [
                180
            ],
            "__typename": [
                1
            ]
        },
        "BillingTrialPeriod": {
            "duration": [
                14
            ],
            "isCreditCardRequired": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "SSOIdentityProvider": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "type": [
                184
            ],
            "status": [
                185
            ],
            "issuer": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "IdentityProviderType": {},
        "SSOIdentityProviderStatus": {},
        "AuthProviders": {
            "sso": [
                183
            ],
            "google": [
                7
            ],
            "magicLink": [
                7
            ],
            "password": [
                7
            ],
            "microsoft": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "AuthBypassProviders": {
            "google": [
                7
            ],
            "password": [
                7
            ],
            "microsoft": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "PublicWorkspaceData": {
            "id": [
                2
            ],
            "authProviders": [
                186
            ],
            "authBypassProviders": [
                187
            ],
            "logo": [
                1
            ],
            "displayName": [
                1
            ],
            "workspaceUrls": [
                178
            ],
            "__typename": [
                1
            ]
        },
        "PublicWorkspaceDataSummary": {
            "id": [
                2
            ],
            "logo": [
                1
            ],
            "displayName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "NativeModelCapabilities": {
            "webSearch": [
                7
            ],
            "twitterSearch": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "ClientAiModelConfig": {
            "modelId": [
                1
            ],
            "label": [
                1
            ],
            "modelFamily": [
                192
            ],
            "modelFamilyLabel": [
                1
            ],
            "sdkPackage": [
                1
            ],
            "inputCostPerMillionTokens": [
                14
            ],
            "outputCostPerMillionTokens": [
                14
            ],
            "nativeCapabilities": [
                190
            ],
            "isDeprecated": [
                7
            ],
            "providerName": [
                1
            ],
            "providerLabel": [
                1
            ],
            "contextWindowTokens": [
                14
            ],
            "maxOutputTokens": [
                14
            ],
            "dataResidency": [
                1
            ],
            "intelligenceIndex": [
                14
            ],
            "outputTokensPerSecond": [
                14
            ],
            "costPerTask": [
                14
            ],
            "efforts": [
                1
            ],
            "effort": [
                1
            ],
            "isBenchmarkInherited": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "ModelFamily": {},
        "ClientAiEvaluationModelConfig": {
            "modelId": [
                1
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "providerLabel": [
                1
            ],
            "isAvailable": [
                7
            ],
            "supportedQuestionTypes": [
                1
            ],
            "maxCriteriaPerQuestion": [
                14
            ],
            "maxScoreLevels": [
                14
            ],
            "medianLatencyMs": [
                14
            ],
            "inputCostPerMillionTokens": [
                14
            ],
            "outputCostPerMillionTokens": [
                14
            ],
            "isDeprecated": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "ClientAiModelTierConfig": {
            "tier": [
                74
            ],
            "modelId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "Billing": {
            "isBillingEnabled": [
                7
            ],
            "billingUrl": [
                1
            ],
            "stripePublishableKey": [
                1
            ],
            "trialPeriods": [
                182
            ],
            "__typename": [
                1
            ]
        },
        "Support": {
            "supportDriver": [
                197
            ],
            "supportFrontChatId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SupportDriver": {},
        "Sentry": {
            "environment": [
                1
            ],
            "release": [
                1
            ],
            "dsn": [
                1
            ],
            "tracesSampleRate": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "Captcha": {
            "provider": [
                200
            ],
            "siteKey": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CaptchaDriverType": {},
        "ApiConfig": {
            "mutationMaximumAffectedRecords": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "PublicFeatureFlagMetadata": {
            "label": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "imagePath": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PublicFeatureFlag": {
            "key": [
                177
            ],
            "metadata": [
                202
            ],
            "__typename": [
                1
            ]
        },
        "ClientConfigMaintenanceMode": {
            "startAt": [
                3
            ],
            "endAt": [
                3
            ],
            "link": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ClientConfig": {
            "appVersion": [
                1
            ],
            "authProviders": [
                186
            ],
            "billing": [
                195
            ],
            "aiModels": [
                191
            ],
            "aiEvaluationModels": [
                193
            ],
            "aiModelTiers": [
                194
            ],
            "signInPrefilled": [
                7
            ],
            "isMultiWorkspaceEnabled": [
                7
            ],
            "isEmailVerificationRequired": [
                7
            ],
            "defaultSubdomain": [
                1
            ],
            "frontDomain": [
                1
            ],
            "publicFunctionDomain": [
                1
            ],
            "analyticsEnabled": [
                7
            ],
            "support": [
                196
            ],
            "isAttachmentPreviewEnabled": [
                7
            ],
            "sentry": [
                198
            ],
            "captcha": [
                199
            ],
            "api": [
                201
            ],
            "canManageFeatureFlags": [
                7
            ],
            "publicFeatureFlags": [
                203
            ],
            "isCookieSessionEnabled": [
                7
            ],
            "isMicrosoftMessagingEnabled": [
                7
            ],
            "isMicrosoftCalendarEnabled": [
                7
            ],
            "isGoogleMessagingEnabled": [
                7
            ],
            "isGoogleCalendarEnabled": [
                7
            ],
            "isConfigVariablesInDbEnabled": [
                7
            ],
            "isImapSmtpCaldavEnabled": [
                7
            ],
            "isEmailingDomainInDemoMode": [
                7
            ],
            "allowRequestsToTwentyIcons": [
                7
            ],
            "calendarBookingPageId": [
                1
            ],
            "isBookCallOnboardingStepEnabled": [
                7
            ],
            "isCompanyEnrichmentEnabled": [
                7
            ],
            "isCloudflareIntegrationEnabled": [
                7
            ],
            "isClickHouseConfigured": [
                7
            ],
            "isWorkspaceSchemaDDLLocked": [
                7
            ],
            "isOnboardingAiChatEnabled": [
                7
            ],
            "enterpriseInstanceType": [
                1
            ],
            "maintenance": [
                204
            ],
            "__typename": [
                1
            ]
        },
        "ClaimableApplicationRegistration": {
            "id": [
                1
            ],
            "universalIdentifier": [
                1
            ],
            "name": [
                1
            ],
            "sourcePackage": [
                1
            ],
            "logoUrl": [
                1
            ],
            "description": [
                1
            ],
            "author": [
                1
            ],
            "isOwned": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "CreateApplicationRegistration": {
            "applicationRegistration": [
                78
            ],
            "clientSecret": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PublicApplicationRegistration": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "logoUrl": [
                1
            ],
            "websiteUrl": [
                1
            ],
            "oAuthScopes": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RotateClientSecret": {
            "clientSecret": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppConnection": {
            "id": [
                151
            ],
            "providerName": [
                1
            ],
            "name": [
                1
            ],
            "handle": [
                1
            ],
            "visibility": [
                1
            ],
            "userWorkspaceId": [
                1
            ],
            "workspaceMemberId": [
                1
            ],
            "accessToken": [
                1
            ],
            "scopes": [
                1
            ],
            "authFailedAt": [
                1
            ],
            "authFailedReason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ResendEmailVerificationToken": {
            "success": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "SSOConnection": {
            "type": [
                184
            ],
            "id": [
                2
            ],
            "issuer": [
                1
            ],
            "name": [
                1
            ],
            "status": [
                185
            ],
            "__typename": [
                1
            ]
        },
        "AvailableWorkspace": {
            "id": [
                2
            ],
            "displayName": [
                1
            ],
            "loginToken": [
                1
            ],
            "personalInviteToken": [
                1
            ],
            "inviteHash": [
                1
            ],
            "workspaceUrls": [
                178
            ],
            "logo": [
                1
            ],
            "sso": [
                212
            ],
            "__typename": [
                1
            ]
        },
        "AvailableWorkspaces": {
            "availableWorkspacesForSignIn": [
                213
            ],
            "availableWorkspacesForSignUp": [
                213
            ],
            "__typename": [
                1
            ]
        },
        "DeletedWorkspaceMember": {
            "id": [
                2
            ],
            "name": [
                36
            ],
            "userEmail": [
                1
            ],
            "avatarUrl": [
                1
            ],
            "userWorkspaceId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationHealthCheckAction": {
            "label": [
                1
            ],
            "location": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationHealthCheckResult": {
            "status": [
                218
            ],
            "title": [
                1
            ],
            "description": [
                1
            ],
            "action": [
                216
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationHealthStatus": {},
        "MarketplaceApp": {
            "id": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "author": [
                1
            ],
            "category": [
                1
            ],
            "logoUrl": [
                1
            ],
            "sourcePackage": [
                1
            ],
            "isVetted": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppRoleObjectPermission": {
            "universalIdentifier": [
                1
            ],
            "objectUniversalIdentifier": [
                1
            ],
            "canReadObjectRecords": [
                7
            ],
            "canUpdateObjectRecords": [
                7
            ],
            "canSoftDeleteObjectRecords": [
                7
            ],
            "canDestroyObjectRecords": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppRoleFieldPermission": {
            "universalIdentifier": [
                1
            ],
            "objectUniversalIdentifier": [
                1
            ],
            "fieldUniversalIdentifier": [
                1
            ],
            "canReadFieldValue": [
                7
            ],
            "canUpdateFieldValue": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppRole": {
            "universalIdentifier": [
                1
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "canUpdateAllSettings": [
                7
            ],
            "canAccessAllTools": [
                7
            ],
            "canReadAllObjectRecords": [
                7
            ],
            "canUpdateAllObjectRecords": [
                7
            ],
            "canSoftDeleteAllObjectRecords": [
                7
            ],
            "canDestroyAllObjectRecords": [
                7
            ],
            "permissionFlagUniversalIdentifiers": [
                1
            ],
            "objectPermissions": [
                220
            ],
            "fieldPermissions": [
                221
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppDetail": {
            "universalIdentifier": [
                1
            ],
            "id": [
                1
            ],
            "name": [
                1
            ],
            "sourceType": [
                5
            ],
            "sourcePackage": [
                1
            ],
            "latestAvailableVersion": [
                1
            ],
            "isListed": [
                7
            ],
            "isVetted": [
                7
            ],
            "description": [
                1
            ],
            "author": [
                1
            ],
            "category": [
                1
            ],
            "logoUrl": [
                1
            ],
            "websiteUrl": [
                1
            ],
            "aboutDescription": [
                1
            ],
            "pricingDescription": [
                1
            ],
            "termsUrl": [
                1
            ],
            "emailSupport": [
                1
            ],
            "issueReportUrl": [
                1
            ],
            "screenshots": [
                1
            ],
            "galleryImages": [
                1
            ],
            "installCount": [
                30
            ],
            "defaultRoleUniversalIdentifier": [
                1
            ],
            "roles": [
                222
            ],
            "requestedCapabilities": [
                1
            ],
            "manifest": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "TriggerInstallApplicationJobResult": {
            "jobId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "TriggerUninstallApplicationJobResult": {
            "jobId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationCapabilityGrant": {
            "id": [
                2
            ],
            "grantedCapabilities": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceCompanyEnrichmentResult": {
            "outcome": [
                228
            ],
            "enrichment": [
                8
            ],
            "personOutcome": [
                229
            ],
            "personEnrichment": [
                8
            ],
            "isBookCallOnboardingStepPending": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceCompanyEnrichmentOutcome": {},
        "WorkspacePersonEnrichmentOutcome": {},
        "Field": {
            "id": [
                2
            ],
            "universalIdentifier": [
                1
            ],
            "type": [
                231
            ],
            "name": [
                1
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "isActive": [
                7
            ],
            "isSystem": [
                7
            ],
            "isUIEditable": [
                7
            ],
            "writability": [
                28
            ],
            "isUIReadOnly": [
                7
            ],
            "isNullable": [
                7
            ],
            "isUnique": [
                7
            ],
            "isSearchable": [
                7
            ],
            "isAuditLogged": [
                7
            ],
            "defaultValue": [
                8
            ],
            "options": [
                8
            ],
            "settings": [
                8
            ],
            "objectMetadataId": [
                2
            ],
            "isLabelSyncedWithName": [
                7
            ],
            "morphId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "applicationId": [
                2
            ],
            "object": [
                24
            ],
            "relation": [
                235
            ],
            "morphRelations": [
                235
            ],
            "__typename": [
                1
            ]
        },
        "FieldMetadataType": {},
        "PageInfo": {
            "hasNextPage": [
                7
            ],
            "hasPreviousPage": [
                7
            ],
            "startCursor": [
                31
            ],
            "endCursor": [
                31
            ],
            "__typename": [
                1
            ]
        },
        "FieldEdge": {
            "node": [
                230
            ],
            "cursor": [
                31
            ],
            "__typename": [
                1
            ]
        },
        "FieldConnection": {
            "pageInfo": [
                232
            ],
            "edges": [
                233
            ],
            "__typename": [
                1
            ]
        },
        "Relation": {
            "type": [
                236
            ],
            "sourceObjectMetadata": [
                24
            ],
            "targetObjectMetadata": [
                24
            ],
            "sourceFieldMetadata": [
                230
            ],
            "targetFieldMetadata": [
                230
            ],
            "__typename": [
                1
            ]
        },
        "RelationType": {},
        "IndexField": {
            "id": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "order": [
                14
            ],
            "subFieldName": [
                1
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "Index": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "isCustom": [
                7
            ],
            "isUnique": [
                7
            ],
            "indexWhereClause": [
                1
            ],
            "indexType": [
                239
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "indexFieldMetadataList": [
                237
            ],
            "__typename": [
                1
            ]
        },
        "IndexType": {},
        "IndexEdge": {
            "node": [
                238
            ],
            "cursor": [
                31
            ],
            "__typename": [
                1
            ]
        },
        "ObjectEdge": {
            "node": [
                24
            ],
            "cursor": [
                31
            ],
            "__typename": [
                1
            ]
        },
        "ObjectConnection": {
            "pageInfo": [
                232
            ],
            "edges": [
                241
            ],
            "__typename": [
                1
            ]
        },
        "ObjectFieldsConnection": {
            "pageInfo": [
                232
            ],
            "edges": [
                233
            ],
            "__typename": [
                1
            ]
        },
        "ObjectIndexMetadatasConnection": {
            "pageInfo": [
                232
            ],
            "edges": [
                240
            ],
            "__typename": [
                1
            ]
        },
        "ObjectRecordCount": {
            "objectNamePlural": [
                1
            ],
            "totalCount": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "SearchField": {
            "id": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "tsVectorFieldMetadataId": [
                2
            ],
            "position": [
                14
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "DomainRecord": {
            "validationType": [
                1
            ],
            "type": [
                1
            ],
            "status": [
                1
            ],
            "key": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "DomainValidRecords": {
            "id": [
                2
            ],
            "domain": [
                1
            ],
            "records": [
                247
            ],
            "isCustomDomainEnabled": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "UpsertRowLevelPermissionPredicatesResult": {
            "predicates": [
                45
            ],
            "predicateGroups": [
                43
            ],
            "__typename": [
                1
            ]
        },
        "LogicFunctionLogs": {
            "logs": [
                1
            ],
            "name": [
                1
            ],
            "universalIdentifier": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "DeleteTwoFactorAuthenticationMethod": {
            "success": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "InitiateTwoFactorAuthenticationProvisioning": {
            "uri": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "VerifyTwoFactorAuthenticationMethod": {
            "success": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "AuthorizeApp": {
            "redirectUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AuthTokenPair": {
            "accessOrWorkspaceAgnosticToken": [
                10
            ],
            "refreshToken": [
                10
            ],
            "__typename": [
                1
            ]
        },
        "AvailableWorkspacesAndAccessTokens": {
            "tokens": [
                255
            ],
            "availableWorkspaces": [
                214
            ],
            "__typename": [
                1
            ]
        },
        "EmailPasswordResetLink": {
            "success": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "InvalidatePassword": {
            "success": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceUrlsAndId": {
            "workspaceUrls": [
                178
            ],
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "SignUp": {
            "loginToken": [
                10
            ],
            "workspace": [
                259
            ],
            "__typename": [
                1
            ]
        },
        "TransientToken": {
            "transientToken": [
                10
            ],
            "__typename": [
                1
            ]
        },
        "ValidatePasswordResetToken": {
            "id": [
                2
            ],
            "email": [
                1
            ],
            "hasPassword": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "VerifyEmailAndGetLoginToken": {
            "loginToken": [
                10
            ],
            "workspaceUrls": [
                178
            ],
            "__typename": [
                1
            ]
        },
        "SubdomainAvailabilityDTO": {
            "isValid": [
                7
            ],
            "available": [
                7
            ],
            "suggestedSubdomain": [
                1
            ],
            "suggestedSubdomains": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceCreationDefaultsDTO": {
            "displayName": [
                1
            ],
            "subdomain": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ApiKeyToken": {
            "token": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AuthTokens": {
            "tokens": [
                255
            ],
            "__typename": [
                1
            ]
        },
        "LoginToken": {
            "loginToken": [
                10
            ],
            "__typename": [
                1
            ]
        },
        "CheckUserExist": {
            "exists": [
                7
            ],
            "availableWorkspacesCount": [
                14
            ],
            "isEmailVerified": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceInviteHashValid": {
            "isValid": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "Impersonate": {
            "loginToken": [
                10
            ],
            "workspace": [
                259
            ],
            "__typename": [
                1
            ]
        },
        "StopImpersonation": {
            "canRestoreImpersonatorSession": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationAuthorization": {
            "id": [
                2
            ],
            "applicationId": [
                2
            ],
            "workspaceId": [
                2
            ],
            "applicationName": [
                1
            ],
            "applicationUniversalIdentifier": [
                1
            ],
            "scopes": [
                1
            ],
            "lastAuthorizedAt": [
                3
            ],
            "lastUsedAt": [
                3
            ],
            "createdAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationExportApplication": {
            "universalIdentifier": [
                1
            ],
            "displayName": [
                1
            ],
            "sourceType": [
                5
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationExportCoverageEntry": {
            "metadataName": [
                1
            ],
            "universalIdentifier": [
                1
            ],
            "status": [
                276
            ],
            "reason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationExportCoverageStatus": {},
        "ApplicationExportFile": {
            "folder": [
                1
            ],
            "path": [
                1
            ],
            "content": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationExport": {
            "application": [
                274
            ],
            "manifest": [
                8
            ],
            "coverage": [
                275
            ],
            "files": [
                277
            ],
            "__typename": [
                1
            ]
        },
        "File": {
            "id": [
                2
            ],
            "path": [
                1
            ],
            "size": [
                14
            ],
            "createdAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationFileCompletionError": {
            "fileId": [
                2
            ],
            "message": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CompleteApplicationFileUploadsResult": {
            "files": [
                279
            ],
            "errors": [
                280
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationFileUploadTarget": {
            "fileId": [
                2
            ],
            "fileFolder": [
                283
            ],
            "filePath": [
                1
            ],
            "uploadUrl": [
                1
            ],
            "contentType": [
                1
            ],
            "expiresAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "FileFolder": {},
        "ApplicationFileUploadError": {
            "fileFolder": [
                283
            ],
            "filePath": [
                1
            ],
            "message": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateApplicationFileUploadsResult": {
            "targets": [
                282
            ],
            "errors": [
                284
            ],
            "__typename": [
                1
            ]
        },
        "DevelopmentApplication": {
            "id": [
                1
            ],
            "universalIdentifier": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceMigration": {
            "applicationUniversalIdentifier": [
                1
            ],
            "actions": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "PublicDomain": {
            "id": [
                2
            ],
            "domain": [
                1
            ],
            "isValidated": [
                7
            ],
            "applicationId": [
                2
            ],
            "createdAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "VerificationRecord": {
            "type": [
                1
            ],
            "key": [
                1
            ],
            "value": [
                1
            ],
            "priority": [
                14
            ],
            "status": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EmailingDomain": {
            "id": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "domain": [
                1
            ],
            "status": [
                291
            ],
            "tenantStatus": [
                292
            ],
            "unsubscribeHostnameStatus": [
                293
            ],
            "verificationRecords": [
                289
            ],
            "verifiedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "EmailingDomainStatus": {},
        "EmailingDomainTenantStatus": {},
        "UnsubscribeHostnameStatus": {},
        "MessageChannel": {
            "id": [
                2
            ],
            "visibility": [
                295
            ],
            "handle": [
                1
            ],
            "displayName": [
                1
            ],
            "type": [
                296
            ],
            "isContactAutoCreationEnabled": [
                7
            ],
            "contactAutoCreationPolicy": [
                297
            ],
            "messageFolderImportPolicy": [
                298
            ],
            "excludeNonProfessionalEmails": [
                7
            ],
            "excludeGroupEmails": [
                7
            ],
            "pendingGroupEmailsAction": [
                299
            ],
            "isSyncEnabled": [
                7
            ],
            "syncedAt": [
                3
            ],
            "syncStatus": [
                300
            ],
            "syncStage": [
                301
            ],
            "syncStageStartedAt": [
                3
            ],
            "throttleFailureCount": [
                14
            ],
            "throttleRetryAfter": [
                3
            ],
            "connectedAccountId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "connectedAccount": [
                174
            ],
            "__typename": [
                1
            ]
        },
        "MessageChannelVisibility": {},
        "MessageChannelType": {},
        "MessageChannelContactAutoCreationPolicy": {},
        "MessageFolderImportPolicy": {},
        "MessageChannelPendingGroupEmailsAction": {},
        "MessageChannelSyncStatus": {},
        "MessageChannelSyncStage": {},
        "IngestedAppMessage": {
            "externalId": [
                1
            ],
            "messageId": [
                2
            ],
            "messageThreadId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "IngestAppMessagesOutput": {
            "messages": [
                302
            ],
            "__typename": [
                1
            ]
        },
        "CreateEmailGroupChannelOutput": {
            "messageChannel": [
                294
            ],
            "forwardingAddress": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CampaignAudiencePreviewDTO": {
            "totalMembers": [
                30
            ],
            "withoutEmail": [
                30
            ],
            "duplicateEmails": [
                30
            ],
            "hardSuppressed": [
                30
            ],
            "globallyUnsubscribed": [
                30
            ],
            "topicUnsubscribed": [
                30
            ],
            "trackingRefused": [
                30
            ],
            "sendable": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "CancelMessageCampaignOutputDTO": {
            "campaignId": [
                1
            ],
            "canceledMessageCount": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "SendEmailViaDomainOutput": {
            "messageId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SendMessageCampaignOutputDTO": {
            "campaignId": [
                1
            ],
            "queuedCount": [
                30
            ],
            "audience": [
                305
            ],
            "__typename": [
                1
            ]
        },
        "DuplicatedMessageList": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "position": [
                14
            ],
            "memberCount": [
                14
            ],
            "createdAt": [
                1
            ],
            "updatedAt": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "MessageSuppression": {
            "id": [
                2
            ],
            "createdAt": [
                3
            ],
            "emailAddress": [
                1
            ],
            "reason": [
                311
            ],
            "source": [
                312
            ],
            "unsubscribeTopicId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "MessageSuppressionReason": {},
        "MessageSuppressionSource": {},
        "MessageSuppressionList": {
            "records": [
                310
            ],
            "totalCount": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "UnsubscribeTopic": {
            "id": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "visibility": [
                315
            ],
            "__typename": [
                1
            ]
        },
        "UnsubscribeTopicVisibility": {},
        "AutocompleteResult": {
            "text": [
                1
            ],
            "placeId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "Location": {
            "lat": [
                14
            ],
            "lng": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "PlaceDetailsResult": {
            "street": [
                1
            ],
            "state": [
                1
            ],
            "postcode": [
                1
            ],
            "city": [
                1
            ],
            "country": [
                1
            ],
            "location": [
                317
            ],
            "__typename": [
                1
            ]
        },
        "ImapSmtpCaldavPublicConnectionParams": {
            "host": [
                1
            ],
            "port": [
                14
            ],
            "username": [
                1
            ],
            "connectionSecurity": [
                172
            ],
            "__typename": [
                1
            ]
        },
        "ImapSmtpCaldavPublicConnectionParameters": {
            "name": [
                1
            ],
            "IMAP": [
                319
            ],
            "SMTP": [
                319
            ],
            "CALDAV": [
                319
            ],
            "__typename": [
                1
            ]
        },
        "ConnectedImapSmtpCaldavAccount": {
            "id": [
                2
            ],
            "handle": [
                1
            ],
            "provider": [
                1
            ],
            "userWorkspaceId": [
                2
            ],
            "connectionParameters": [
                320
            ],
            "__typename": [
                1
            ]
        },
        "ImapSmtpCaldavConnectionSuccess": {
            "success": [
                7
            ],
            "connectedAccountId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AgentMessagePart": {
            "id": [
                2
            ],
            "messageId": [
                2
            ],
            "orderIndex": [
                30
            ],
            "type": [
                1
            ],
            "textContent": [
                1
            ],
            "reasoningContent": [
                1
            ],
            "toolName": [
                1
            ],
            "toolCallId": [
                1
            ],
            "toolInput": [
                8
            ],
            "toolOutput": [
                8
            ],
            "state": [
                1
            ],
            "providerExecuted": [
                7
            ],
            "errorMessage": [
                1
            ],
            "errorDetails": [
                8
            ],
            "sourceUrlSourceId": [
                1
            ],
            "sourceUrlUrl": [
                1
            ],
            "sourceUrlTitle": [
                1
            ],
            "sourceDocumentSourceId": [
                1
            ],
            "sourceDocumentMediaType": [
                1
            ],
            "sourceDocumentTitle": [
                1
            ],
            "sourceDocumentFilename": [
                1
            ],
            "fileMediaType": [
                1
            ],
            "fileFilename": [
                1
            ],
            "fileId": [
                2
            ],
            "fileUrl": [
                1
            ],
            "providerMetadata": [
                8
            ],
            "createdAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "AgentMessage": {
            "id": [
                2
            ],
            "threadId": [
                2
            ],
            "turnId": [
                2
            ],
            "agentId": [
                2
            ],
            "senderUserWorkspaceId": [
                2
            ],
            "role": [
                1
            ],
            "status": [
                1
            ],
            "parts": [
                323
            ],
            "processedAt": [
                3
            ],
            "createdAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "Webhook": {
            "id": [
                2
            ],
            "targetUrl": [
                1
            ],
            "operations": [
                1
            ],
            "description": [
                1
            ],
            "secret": [
                1
            ],
            "applicationId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "deletedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "ToolIndexEntry": {
            "name": [
                1
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "category": [
                1
            ],
            "objectName": [
                1
            ],
            "icon": [
                1
            ],
            "widgetName": [
                1
            ],
            "frontComponentId": [
                1
            ],
            "inputSchema": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "RunAgentResult": {
            "result": [
                8
            ],
            "error": [
                1
            ],
            "success": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "ChannelSyncSuccess": {
            "success": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "CreateCalendarEventOutput": {
            "success": [
                7
            ],
            "iCalUid": [
                1
            ],
            "calendarEventId": [
                1
            ],
            "conferenceLink": [
                1
            ],
            "error": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "BarChartSeries": {
            "key": [
                1
            ],
            "label": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "BarChartData": {
            "data": [
                8
            ],
            "indexBy": [
                1
            ],
            "keys": [
                1
            ],
            "series": [
                330
            ],
            "xAxisLabel": [
                1
            ],
            "yAxisLabel": [
                1
            ],
            "showLegend": [
                7
            ],
            "showDataLabels": [
                7
            ],
            "layout": [
                104
            ],
            "groupMode": [
                103
            ],
            "hasTooManyGroups": [
                7
            ],
            "formattedToRawLookup": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "LineChartDataPoint": {
            "x": [
                1
            ],
            "y": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "LineChartSeries": {
            "key": [
                1
            ],
            "label": [
                1
            ],
            "data": [
                332
            ],
            "__typename": [
                1
            ]
        },
        "LineChartData": {
            "series": [
                333
            ],
            "xAxisLabel": [
                1
            ],
            "yAxisLabel": [
                1
            ],
            "showLegend": [
                7
            ],
            "showDataLabels": [
                7
            ],
            "hasTooManyGroups": [
                7
            ],
            "formattedToRawLookup": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "PieChartDataItem": {
            "key": [
                1
            ],
            "value": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "PieChartData": {
            "data": [
                335
            ],
            "showLegend": [
                7
            ],
            "showDataLabels": [
                7
            ],
            "showCenterMetric": [
                7
            ],
            "hasTooManyGroups": [
                7
            ],
            "formattedToRawLookup": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "DuplicatedDashboard": {
            "id": [
                2
            ],
            "title": [
                1
            ],
            "pageLayoutId": [
                2
            ],
            "position": [
                14
            ],
            "createdAt": [
                1
            ],
            "updatedAt": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AiChatUsage": {
            "limitValue": [
                141
            ],
            "consumedValue": [
                141
            ],
            "periodEnd": [
                3
            ],
            "kind": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "Skill": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "label": [
                1
            ],
            "icon": [
                1
            ],
            "description": [
                1
            ],
            "content": [
                1
            ],
            "isCustom": [
                7
            ],
            "isSystem": [
                7
            ],
            "isActive": [
                7
            ],
            "applicationId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "AgentChatThread": {
            "id": [
                151
            ],
            "title": [
                1
            ],
            "totalCacheReadTokens": [
                30
            ],
            "totalInputTokens": [
                30
            ],
            "totalOutputTokens": [
                30
            ],
            "contextWindowTokens": [
                30
            ],
            "conversationSize": [
                30
            ],
            "totalInputCredits": [
                14
            ],
            "totalOutputCredits": [
                14
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "deletedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "AiSystemPromptSection": {
            "title": [
                1
            ],
            "content": [
                1
            ],
            "estimatedTokenCount": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "AiSystemPromptPreview": {
            "sections": [
                341
            ],
            "estimatedTokenCount": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "ChatStreamError": {
            "code": [
                1
            ],
            "message": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ChatStreamCatchupChunks": {
            "chunks": [
                8
            ],
            "maxSeq": [
                30
            ],
            "error": [
                343
            ],
            "__typename": [
                1
            ]
        },
        "SendChatMessageResult": {
            "messageId": [
                1
            ],
            "queued": [
                7
            ],
            "streamId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AgentChatEvent": {
            "threadId": [
                1
            ],
            "event": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "SendInboxMessageResult": {
            "threadId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "StartWorkspaceSetupChatResult": {
            "outcome": [
                349
            ],
            "thread": [
                340
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceSetupChatOutcome": {},
        "SendEmailOutput": {
            "success": [
                7
            ],
            "error": [
                1
            ],
            "messageThreadId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RecordExport": {
            "id": [
                2
            ],
            "filename": [
                1
            ],
            "progress": [
                30
            ],
            "errorMessage": [
                1
            ],
            "downloadPath": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RecordPermissionsResult": {
            "objectMetadataId": [
                2
            ],
            "recordId": [
                2
            ],
            "permissions": [
                149
            ],
            "__typename": [
                1
            ]
        },
        "AgentTurnEvaluation": {
            "id": [
                2
            ],
            "turnId": [
                2
            ],
            "score": [
                30
            ],
            "comment": [
                1
            ],
            "createdAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "AgentTurn": {
            "id": [
                2
            ],
            "threadId": [
                2
            ],
            "agentId": [
                2
            ],
            "evaluations": [
                353
            ],
            "messages": [
                324
            ],
            "createdAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "WorkspaceAiStats": {
            "conversationsCount": [
                30
            ],
            "skillsCount": [
                30
            ],
            "toolsCount": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "EnqueueJobResult": {
            "enqueued": [
                7
            ],
            "logicFunctionUniversalIdentifier": [
                1
            ],
            "jobId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EnqueueJobsResult": {
            "enqueued": [
                7
            ],
            "logicFunctionUniversalIdentifier": [
                1
            ],
            "enqueuedJobsCount": [
                30
            ],
            "jobIds": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppKeyValue": {
            "key": [
                1
            ],
            "value": [
                8
            ],
            "scope": [
                359
            ],
            "__typename": [
                1
            ]
        },
        "AppKeyValueScope": {},
        "CalendarChannel": {
            "id": [
                2
            ],
            "handle": [
                1
            ],
            "syncStatus": [
                361
            ],
            "syncStage": [
                362
            ],
            "visibility": [
                363
            ],
            "isContactAutoCreationEnabled": [
                7
            ],
            "contactAutoCreationPolicy": [
                364
            ],
            "isSyncEnabled": [
                7
            ],
            "syncedAt": [
                3
            ],
            "syncStageStartedAt": [
                3
            ],
            "throttleFailureCount": [
                14
            ],
            "connectedAccountId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "CalendarChannelSyncStatus": {},
        "CalendarChannelSyncStage": {},
        "CalendarChannelVisibility": {},
        "CalendarChannelContactAutoCreationPolicy": {},
        "MessageFolder": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "isSentFolder": [
                7
            ],
            "isSynced": [
                7
            ],
            "parentFolderId": [
                1
            ],
            "externalId": [
                1
            ],
            "pendingSyncAction": [
                366
            ],
            "messageChannelId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "MessageFolderPendingSyncAction": {},
        "MetadataTranslation": {
            "metadataName": [
                1
            ],
            "recordId": [
                2
            ],
            "objectMetadataId": [
                2
            ],
            "property": [
                1
            ],
            "locale": [
                1
            ],
            "sourceValue": [
                1
            ],
            "canonicalValue": [
                1
            ],
            "value": [
                1
            ],
            "provenance": [
                368
            ],
            "__typename": [
                1
            ]
        },
        "MetadataTranslationProvenance": {},
        "TimelineActivityTypeEmitThrough": {
            "relationFieldUniversalIdentifier": [
                2
            ],
            "triggerFieldUniversalIdentifiers": [
                2
            ],
            "happensAtFieldUniversalIdentifier": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "TimelineActivityTypeEmit": {
            "on": [
                1
            ],
            "objectUniversalIdentifier": [
                2
            ],
            "through": [
                369
            ],
            "__typename": [
                1
            ]
        },
        "TimelineActivityType": {
            "id": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "name": [
                1
            ],
            "label": [
                1
            ],
            "emit": [
                370
            ],
            "action": [
                1
            ],
            "icon": [
                1
            ],
            "frontComponentUniversalIdentifier": [
                2
            ],
            "objectUniversalIdentifier": [
                2
            ],
            "replacesTimelineActivityTypeUniversalIdentifier": [
                2
            ],
            "isActive": [
                7
            ],
            "applicationId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "ValidationRule": {
            "id": [
                2
            ],
            "objectMetadataId": [
                2
            ],
            "errorFieldMetadataId": [
                2
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "expression": [
                1
            ],
            "message": [
                1
            ],
            "isActive": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "PermissionFlag": {
            "id": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "key": [
                1
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "permissionType": [
                1
            ],
            "applicationId": [
                2
            ],
            "createdAt": [
                3
            ],
            "updatedAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "CollectionHash": {
            "collectionName": [
                375
            ],
            "hash": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AllMetadataName": {},
        "MinimalObjectMetadata": {
            "id": [
                2
            ],
            "nameSingular": [
                1
            ],
            "namePlural": [
                1
            ],
            "labelSingular": [
                1
            ],
            "labelPlural": [
                1
            ],
            "icon": [
                1
            ],
            "color": [
                1
            ],
            "isActive": [
                7
            ],
            "isSystem": [
                7
            ],
            "isRemote": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "MinimalView": {
            "id": [
                2
            ],
            "type": [
                66
            ],
            "key": [
                67
            ],
            "objectMetadataId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "MinimalMetadata": {
            "objectMetadataItems": [
                376
            ],
            "views": [
                377
            ],
            "collectionHashes": [
                374
            ],
            "__typename": [
                1
            ]
        },
        "Query": {
            "recordSharing": [
                154,
                {
                    "target": [
                        380,
                        "RecordSharingTargetInput!"
                    ]
                }
            ],
            "navigationMenuItems": [
                147
            ],
            "navigationMenuItem": [
                147,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "applicationSdkClientChecksums": [
                79,
                {
                    "applicationId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "isApplicationStopped": [
                7,
                {
                    "applicationUniversalIdentifier": [
                        1,
                        "String!"
                    ]
                }
            ],
            "usageLimits": [
                143
            ],
            "usageQuotasWithConsumption": [
                140
            ],
            "usageQuotaDefinitions": [
                139
            ],
            "usageQuotaScopeConsumption": [
                142,
                {
                    "input": [
                        381,
                        "UsageQuotaScopeInput!"
                    ]
                }
            ],
            "getPageLayoutWidgets": [
                83,
                {
                    "pageLayoutTabId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getPageLayoutWidget": [
                83,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getPageLayoutTabs": [
                129,
                {
                    "pageLayoutId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getPageLayoutTab": [
                129,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getPageLayouts": [
                130,
                {
                    "objectMetadataId": [
                        1
                    ],
                    "pageLayoutType": [
                        131
                    ]
                }
            ],
            "getPageLayout": [
                130,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getViews": [
                65,
                {
                    "objectMetadataId": [
                        1
                    ],
                    "viewTypes": [
                        66,
                        "[ViewType!]"
                    ]
                }
            ],
            "getView": [
                65,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getViewSorts": [
                62,
                {
                    "viewId": [
                        1
                    ]
                }
            ],
            "getViewSort": [
                62,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getViewFilters": [
                59,
                {
                    "viewId": [
                        1
                    ]
                }
            ],
            "getViewFilter": [
                59,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getViewFields": [
                55,
                {
                    "viewId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getViewField": [
                55,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getViewFieldGroups": [
                64,
                {
                    "viewId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getViewFieldGroup": [
                64,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findManyAgents": [
                9
            ],
            "findOneAgent": [
                9,
                {
                    "input": [
                        382,
                        "AgentIdInput!"
                    ]
                }
            ],
            "objects": [
                242,
                {
                    "paging": [
                        29,
                        "CursorPaging!"
                    ],
                    "filter": [
                        383,
                        "ObjectFilter!"
                    ]
                }
            ],
            "object": [
                24,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "objectRecordCounts": [
                245
            ],
            "mostlyEmptyFieldMetadataIds": [
                2,
                {
                    "objectMetadataId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "currentUserSessions": [
                164
            ],
            "findOneLogicFunction": [
                22,
                {
                    "input": [
                        384,
                        "LogicFunctionIdInput!"
                    ]
                }
            ],
            "findManyLogicFunctions": [
                22
            ],
            "getAvailablePackages": [
                8,
                {
                    "input": [
                        384,
                        "LogicFunctionIdInput!"
                    ]
                }
            ],
            "getLogicFunctionSourceCode": [
                1,
                {
                    "input": [
                        384,
                        "LogicFunctionIdInput!"
                    ]
                }
            ],
            "commandMenuItems": [
                13
            ],
            "commandMenuItem": [
                13,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "frontComponents": [
                12
            ],
            "frontComponent": [
                12,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "getInviteSuggestions": [
                166
            ],
            "applicationConnectionProviders": [
                133,
                {
                    "applicationId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "findWorkspaceInvitations": [
                169
            ],
            "getApprovedAccessDomains": [
                165
            ],
            "getRoles": [
                50
            ],
            "apiKeys": [
                0
            ],
            "getApiKeyRoles": [
                50
            ],
            "apiKey": [
                0,
                {
                    "input": [
                        385,
                        "GetApiKeyInput!"
                    ]
                }
            ],
            "getViewFilterGroups": [
                57,
                {
                    "viewId": [
                        1
                    ]
                }
            ],
            "getViewFilterGroup": [
                57,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "myConnectedAccounts": [
                174
            ],
            "applicationConnectedAccounts": [
                175,
                {
                    "applicationId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "currentWorkspace": [
                71
            ],
            "getPublicWorkspaceDataByDomain": [
                188,
                {
                    "origin": [
                        1
                    ]
                }
            ],
            "getPublicWorkspaceDataById": [
                189,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "findApplicationRegistrationByClientId": [
                208,
                {
                    "clientId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findApplicationRegistrationByUniversalIdentifier": [
                78,
                {
                    "universalIdentifier": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findManyApplicationRegistrations": [
                78
            ],
            "findOneApplicationRegistration": [
                78,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findApplicationRegistrationStats": [
                181,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findApplicationRegistrationVariables": [
                179,
                {
                    "applicationRegistrationId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "applicationRegistrationTarballUrl": [
                1,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findClaimableApplicationRegistration": [
                206,
                {
                    "sourcePackage": [
                        1
                    ],
                    "universalIdentifier": [
                        1
                    ]
                }
            ],
            "githubClaimAuthorizationUrl": [
                1,
                {
                    "applicationRegistrationId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findManyApplications": [
                51
            ],
            "findOneApplication": [
                51,
                {
                    "id": [
                        2
                    ],
                    "universalIdentifier": [
                        2
                    ]
                }
            ],
            "findInstallApplicationJobStatus": [
                155,
                {
                    "universalIdentifier": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findUninstallApplicationJobStatus": [
                155,
                {
                    "universalIdentifier": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findManyMarketplaceApps": [
                219,
                {
                    "universalIdentifiers": [
                        1,
                        "[String!]"
                    ]
                }
            ],
            "findMarketplaceAppDetail": [
                223,
                {
                    "universalIdentifier": [
                        1,
                        "String!"
                    ]
                }
            ],
            "publicMarketplaceApps": [
                219,
                {
                    "isVetted": [
                        7,
                        "Boolean!"
                    ]
                }
            ],
            "publicMarketplaceAppDetail": [
                223,
                {
                    "universalIdentifier": [
                        1,
                        "String!"
                    ]
                }
            ],
            "fields": [
                234,
                {
                    "paging": [
                        29,
                        "CursorPaging!"
                    ],
                    "filter": [
                        32,
                        "FieldFilter!"
                    ]
                }
            ],
            "field": [
                230,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "getViewGroups": [
                61,
                {
                    "viewId": [
                        1
                    ]
                }
            ],
            "getViewGroup": [
                61,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "previewMessageCampaignAudience": [
                305,
                {
                    "input": [
                        386,
                        "PreviewMessageCampaignAudienceInput!"
                    ]
                }
            ],
            "messageSuppressions": [
                313,
                {
                    "input": [
                        387,
                        "FindMessageSuppressionsInput!"
                    ]
                }
            ],
            "unsubscribeTopics": [
                314
            ],
            "myMessageChannels": [
                294,
                {
                    "connectedAccountId": [
                        2
                    ]
                }
            ],
            "appMessageChannels": [
                294,
                {
                    "filter": [
                        388
                    ]
                }
            ],
            "getEmailingDomains": [
                290
            ],
            "getToolIndex": [
                326
            ],
            "getToolInputSchema": [
                8,
                {
                    "toolName": [
                        1,
                        "String!"
                    ]
                }
            ],
            "webhooks": [
                325
            ],
            "webhook": [
                325,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "myMessageFolders": [
                365,
                {
                    "messageChannelId": [
                        2
                    ]
                }
            ],
            "myCalendarChannels": [
                360,
                {
                    "connectedAccountId": [
                        2
                    ]
                }
            ],
            "getPermissionFlags": [
                373
            ],
            "minimalMetadata": [
                378
            ],
            "appKeyValue": [
                358,
                {
                    "key": [
                        1,
                        "String!"
                    ],
                    "scope": [
                        359
                    ]
                }
            ],
            "getJobs": [
                155,
                {
                    "jobIds": [
                        1,
                        "[String!]!"
                    ]
                }
            ],
            "appConnections": [
                210,
                {
                    "filter": [
                        389
                    ]
                }
            ],
            "appConnection": [
                210,
                {
                    "id": [
                        151,
                        "ID!"
                    ]
                }
            ],
            "findWorkspaceAiStats": [
                355
            ],
            "aiChatUsage": [
                338
            ],
            "chatThread": [
                340,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "chatMessages": [
                324,
                {
                    "threadId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "chatStreamCatchupChunks": [
                344,
                {
                    "threadId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "getAiSystemPromptPreview": [
                342
            ],
            "skills": [
                339
            ],
            "skill": [
                339,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "agentTurns": [
                354,
                {
                    "agentId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "validationRules": [
                372,
                {
                    "objectMetadataId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "timelineActivityTypes": [
                371
            ],
            "metadataTranslations": [
                367,
                {
                    "input": [
                        390,
                        "MetadataTranslationsInput!"
                    ]
                }
            ],
            "recordPermissions": [
                352,
                {
                    "targets": [
                        391,
                        "[RecordPermissionsTargetInput!]!"
                    ]
                }
            ],
            "pieChartData": [
                336,
                {
                    "input": [
                        392,
                        "PieChartDataInput!"
                    ]
                }
            ],
            "lineChartData": [
                334,
                {
                    "input": [
                        393,
                        "LineChartDataInput!"
                    ]
                }
            ],
            "barChartData": [
                331,
                {
                    "input": [
                        394,
                        "BarChartDataInput!"
                    ]
                }
            ],
            "checkUserExists": [
                269,
                {
                    "email": [
                        1,
                        "String!"
                    ],
                    "captchaToken": [
                        1
                    ]
                }
            ],
            "checkWorkspaceInviteHashIsValid": [
                270,
                {
                    "inviteHash": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findWorkspaceFromInviteHash": [
                71,
                {
                    "inviteHash": [
                        1,
                        "String!"
                    ]
                }
            ],
            "checkWorkspaceSubdomainAvailability": [
                264,
                {
                    "subdomain": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getWorkspaceCreationDefaults": [
                265
            ],
            "validatePasswordResetToken": [
                262,
                {
                    "passwordResetToken": [
                        1,
                        "String!"
                    ]
                }
            ],
            "currentUser": [
                75
            ],
            "callRecordingIdForCalendarEvent": [
                2,
                {
                    "calendarEventId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "getConnectedImapSmtpCaldavAccount": [
                321,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "getAutoCompleteAddress": [
                316,
                {
                    "address": [
                        1,
                        "String!"
                    ],
                    "token": [
                        1,
                        "String!"
                    ],
                    "country": [
                        1
                    ],
                    "isFieldCity": [
                        7
                    ]
                }
            ],
            "getAddressDetails": [
                318,
                {
                    "placeId": [
                        1,
                        "String!"
                    ],
                    "token": [
                        1,
                        "String!"
                    ]
                }
            ],
            "findManyPublicDomains": [
                288
            ],
            "exportApplication": [
                278,
                {
                    "universalIdentifier": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "applicationCoreGraphqlSchema": [
                1,
                {
                    "applicationUniversalIdentifier": [
                        1,
                        "String!"
                    ]
                }
            ],
            "currentUserApplicationAuthorizations": [
                273
            ],
            "__typename": [
                1
            ]
        },
        "RecordSharingTargetInput": {
            "objectMetadataId": [
                2
            ],
            "recordId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UsageQuotaScopeInput": {
            "resourceType": [
                137
            ],
            "operationType": [
                138
            ],
            "spenderType": [
                1
            ],
            "spenderId": [
                1
            ],
            "periodUnit": [
                1
            ],
            "meter": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AgentIdInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "ObjectFilter": {
            "and": [
                383
            ],
            "or": [
                383
            ],
            "id": [
                33
            ],
            "universalIdentifier": [
                33
            ],
            "isActive": [
                34
            ],
            "isRemote": [
                34
            ],
            "isSearchable": [
                34
            ],
            "isSystem": [
                34
            ],
            "isUICreatable": [
                34
            ],
            "isUIEditable": [
                34
            ],
            "isUIReadOnly": [
                34
            ],
            "__typename": [
                1
            ]
        },
        "LogicFunctionIdInput": {
            "id": [
                151
            ],
            "__typename": [
                1
            ]
        },
        "GetApiKeyInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "PreviewMessageCampaignAudienceInput": {
            "listId": [
                1
            ],
            "unsubscribeTopicId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "FindMessageSuppressionsInput": {
            "reason": [
                311
            ],
            "searchTerm": [
                1
            ],
            "unsubscribeTopicId": [
                2
            ],
            "limit": [
                30
            ],
            "offset": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "ListAppMessageChannelsInput": {
            "connectedAccountId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "ListAppConnectionsInput": {
            "providerName": [
                1
            ],
            "userWorkspaceId": [
                1
            ],
            "visibility": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "MetadataTranslationsInput": {
            "objectMetadataId": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "locale": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RecordPermissionsTargetInput": {
            "objectMetadataId": [
                2
            ],
            "recordId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "PieChartDataInput": {
            "objectMetadataId": [
                2
            ],
            "configuration": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "LineChartDataInput": {
            "objectMetadataId": [
                2
            ],
            "configuration": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "BarChartDataInput": {
            "objectMetadataId": [
                2
            ],
            "configuration": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "Mutation": {
            "addQueryToEventStream": [
                7,
                {
                    "input": [
                        396,
                        "AddQuerySubscriptionInput!"
                    ]
                }
            ],
            "removeQueryFromEventStream": [
                7,
                {
                    "input": [
                        397,
                        "RemoveQueryFromEventStreamInput!"
                    ]
                }
            ],
            "setRecordShare": [
                154,
                {
                    "target": [
                        380,
                        "RecordSharingTargetInput!"
                    ],
                    "principal": [
                        398,
                        "RecordSharePrincipalInput!"
                    ],
                    "enabled": [
                        7,
                        "Boolean!"
                    ],
                    "accessLevel": [
                        152
                    ]
                }
            ],
            "createManyNavigationMenuItems": [
                147,
                {
                    "inputs": [
                        399,
                        "[CreateNavigationMenuItemInput!]!"
                    ]
                }
            ],
            "createNavigationMenuItem": [
                147,
                {
                    "input": [
                        399,
                        "CreateNavigationMenuItemInput!"
                    ]
                }
            ],
            "updateManyNavigationMenuItems": [
                147,
                {
                    "inputs": [
                        400,
                        "[UpdateOneNavigationMenuItemInput!]!"
                    ]
                }
            ],
            "updateNavigationMenuItem": [
                147,
                {
                    "input": [
                        400,
                        "UpdateOneNavigationMenuItemInput!"
                    ]
                }
            ],
            "deleteManyNavigationMenuItems": [
                147,
                {
                    "ids": [
                        2,
                        "[UUID!]!"
                    ]
                }
            ],
            "deleteNavigationMenuItem": [
                147,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "createFileUpload": [
                145,
                {
                    "filename": [
                        1,
                        "String!"
                    ],
                    "size": [
                        14,
                        "Float!"
                    ],
                    "fileFolder": [
                        283,
                        "FileFolder!"
                    ],
                    "fieldMetadataId": [
                        1
                    ],
                    "fieldMetadataUniversalIdentifier": [
                        1
                    ]
                }
            ],
            "completeFileUpload": [
                144,
                {
                    "fileId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "uploadWorkspaceLogo": [
                144,
                {
                    "file": [
                        402,
                        "Upload!"
                    ]
                }
            ],
            "uploadWorkspaceMemberProfilePicture": [
                144,
                {
                    "file": [
                        402,
                        "Upload!"
                    ]
                }
            ],
            "completeWorkspaceLogoUpload": [
                144,
                {
                    "fileId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "completeWorkspaceMemberProfilePictureUpload": [
                144,
                {
                    "fileId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "uploadFilesFieldFileByUniversalIdentifier": [
                144,
                {
                    "file": [
                        402,
                        "Upload!"
                    ],
                    "fieldMetadataUniversalIdentifier": [
                        1,
                        "String!"
                    ]
                }
            ],
            "createUsageLimit": [
                143,
                {
                    "input": [
                        403,
                        "CreateUsageLimitInput!"
                    ]
                }
            ],
            "updateUsageLimit": [
                143,
                {
                    "input": [
                        404,
                        "UpdateUsageLimitInput!"
                    ]
                }
            ],
            "deleteUsageLimit": [
                7,
                {
                    "usageLimitId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "createPageLayoutWidget": [
                83,
                {
                    "input": [
                        405,
                        "CreatePageLayoutWidgetInput!"
                    ]
                }
            ],
            "updatePageLayoutWidget": [
                83,
                {
                    "id": [
                        1,
                        "String!"
                    ],
                    "input": [
                        406,
                        "UpdatePageLayoutWidgetInput!"
                    ]
                }
            ],
            "destroyPageLayoutWidget": [
                7,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "createPageLayoutTab": [
                129,
                {
                    "input": [
                        407,
                        "CreatePageLayoutTabInput!"
                    ]
                }
            ],
            "updatePageLayoutTab": [
                129,
                {
                    "id": [
                        1,
                        "String!"
                    ],
                    "input": [
                        408,
                        "UpdatePageLayoutTabInput!"
                    ]
                }
            ],
            "destroyPageLayoutTab": [
                7,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "createPageLayout": [
                130,
                {
                    "input": [
                        409,
                        "CreatePageLayoutInput!"
                    ]
                }
            ],
            "updatePageLayout": [
                130,
                {
                    "id": [
                        1,
                        "String!"
                    ],
                    "input": [
                        410,
                        "UpdatePageLayoutInput!"
                    ]
                }
            ],
            "destroyPageLayout": [
                7,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "updatePageLayoutWithTabsAndWidgets": [
                130,
                {
                    "id": [
                        1,
                        "String!"
                    ],
                    "input": [
                        411,
                        "UpdatePageLayoutWithTabsInput!"
                    ]
                }
            ],
            "resetPageLayoutToDefault": [
                130,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "resetPageLayoutWidgetToDefault": [
                83,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "resetPageLayoutTabToDefault": [
                129,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "createView": [
                65,
                {
                    "input": [
                        414,
                        "CreateViewInput!"
                    ]
                }
            ],
            "updateView": [
                65,
                {
                    "id": [
                        1,
                        "String!"
                    ],
                    "input": [
                        415,
                        "UpdateViewInput!"
                    ]
                }
            ],
            "deleteView": [
                7,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "destroyView": [
                7,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "upsertViewWidget": [
                65,
                {
                    "input": [
                        416,
                        "UpsertViewWidgetInput!"
                    ]
                }
            ],
            "createViewSort": [
                62,
                {
                    "input": [
                        422,
                        "CreateViewSortInput!"
                    ]
                }
            ],
            "updateViewSort": [
                62,
                {
                    "input": [
                        423,
                        "UpdateViewSortInput!"
                    ]
                }
            ],
            "deleteViewSort": [
                7,
                {
                    "input": [
                        425,
                        "DeleteViewSortInput!"
                    ]
                }
            ],
            "destroyViewSort": [
                7,
                {
                    "input": [
                        426,
                        "DestroyViewSortInput!"
                    ]
                }
            ],
            "createViewFilter": [
                59,
                {
                    "input": [
                        427,
                        "CreateViewFilterInput!"
                    ]
                }
            ],
            "updateViewFilter": [
                59,
                {
                    "input": [
                        428,
                        "UpdateViewFilterInput!"
                    ]
                }
            ],
            "deleteViewFilter": [
                59,
                {
                    "input": [
                        430,
                        "DeleteViewFilterInput!"
                    ]
                }
            ],
            "destroyViewFilter": [
                59,
                {
                    "input": [
                        431,
                        "DestroyViewFilterInput!"
                    ]
                }
            ],
            "updateViewField": [
                55,
                {
                    "input": [
                        432,
                        "UpdateViewFieldInput!"
                    ]
                }
            ],
            "createViewField": [
                55,
                {
                    "input": [
                        434,
                        "CreateViewFieldInput!"
                    ]
                }
            ],
            "createManyViewFields": [
                55,
                {
                    "inputs": [
                        434,
                        "[CreateViewFieldInput!]!"
                    ]
                }
            ],
            "deleteViewField": [
                55,
                {
                    "input": [
                        435,
                        "DeleteViewFieldInput!"
                    ]
                }
            ],
            "destroyViewField": [
                55,
                {
                    "input": [
                        436,
                        "DestroyViewFieldInput!"
                    ]
                }
            ],
            "updateViewFieldGroup": [
                64,
                {
                    "input": [
                        437,
                        "UpdateViewFieldGroupInput!"
                    ]
                }
            ],
            "createViewFieldGroup": [
                64,
                {
                    "input": [
                        439,
                        "CreateViewFieldGroupInput!"
                    ]
                }
            ],
            "createManyViewFieldGroups": [
                64,
                {
                    "inputs": [
                        439,
                        "[CreateViewFieldGroupInput!]!"
                    ]
                }
            ],
            "deleteViewFieldGroup": [
                64,
                {
                    "input": [
                        440,
                        "DeleteViewFieldGroupInput!"
                    ]
                }
            ],
            "destroyViewFieldGroup": [
                64,
                {
                    "input": [
                        441,
                        "DestroyViewFieldGroupInput!"
                    ]
                }
            ],
            "upsertFieldsWidget": [
                65,
                {
                    "input": [
                        442,
                        "UpsertFieldsWidgetInput!"
                    ]
                }
            ],
            "createOneAgent": [
                9,
                {
                    "input": [
                        445,
                        "CreateAgentInput!"
                    ]
                }
            ],
            "updateOneAgent": [
                9,
                {
                    "input": [
                        446,
                        "UpdateAgentInput!"
                    ]
                }
            ],
            "deleteOneAgent": [
                9,
                {
                    "input": [
                        382,
                        "AgentIdInput!"
                    ]
                }
            ],
            "createOneObject": [
                24,
                {
                    "input": [
                        447,
                        "CreateOneObjectInput!"
                    ]
                }
            ],
            "deleteOneObject": [
                24,
                {
                    "input": [
                        449,
                        "DeleteOneObjectInput!"
                    ]
                }
            ],
            "updateOneObject": [
                24,
                {
                    "input": [
                        450,
                        "UpdateOneObjectInput!"
                    ]
                }
            ],
            "updateManyObjects": [
                24,
                {
                    "inputs": [
                        450,
                        "[UpdateOneObjectInput!]!"
                    ]
                }
            ],
            "createOneIndex": [
                238,
                {
                    "input": [
                        453,
                        "CreateOneIndexInput!"
                    ]
                }
            ],
            "deleteOneIndex": [
                238,
                {
                    "input": [
                        456,
                        "DeleteOneIndexInput!"
                    ]
                }
            ],
            "revokeUserSession": [
                7,
                {
                    "userSessionId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "revokeAllOtherUserSessions": [
                30
            ],
            "deleteOneLogicFunction": [
                22,
                {
                    "input": [
                        384,
                        "LogicFunctionIdInput!"
                    ]
                }
            ],
            "createOneLogicFunction": [
                22,
                {
                    "input": [
                        457,
                        "CreateLogicFunctionFromSourceInput!"
                    ]
                }
            ],
            "executeOneLogicFunction": [
                134,
                {
                    "input": [
                        458,
                        "ExecuteOneLogicFunctionInput!"
                    ]
                }
            ],
            "updateOneLogicFunction": [
                7,
                {
                    "input": [
                        459,
                        "UpdateLogicFunctionFromSourceInput!"
                    ]
                }
            ],
            "createCommandMenuItem": [
                13,
                {
                    "input": [
                        461,
                        "CreateCommandMenuItemInput!"
                    ]
                }
            ],
            "updateCommandMenuItem": [
                13,
                {
                    "input": [
                        462,
                        "UpdateCommandMenuItemInput!"
                    ]
                }
            ],
            "resetCommandMenuItem": [
                13,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "deleteCommandMenuItem": [
                13,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "generateFrontComponentApplicationTokenPair": [
                11,
                {
                    "applicationId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "createFrontComponent": [
                12,
                {
                    "input": [
                        463,
                        "CreateFrontComponentInput!"
                    ]
                }
            ],
            "updateFrontComponent": [
                12,
                {
                    "input": [
                        464,
                        "UpdateFrontComponentInput!"
                    ]
                }
            ],
            "deleteFrontComponent": [
                12,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "updateOneApplicationVariable": [
                7,
                {
                    "key": [
                        1,
                        "String!"
                    ],
                    "value": [
                        1,
                        "String!"
                    ],
                    "applicationId": [
                        2
                    ]
                }
            ],
            "skipSyncEmailOnboardingStep": [
                168,
                {
                    "isAutoSkipped": [
                        7,
                        "Boolean!"
                    ]
                }
            ],
            "completeBookCallOnboardingStep": [
                168,
                {
                    "hasBookedCall": [
                        7,
                        "Boolean!"
                    ],
                    "isAutoSkipped": [
                        7,
                        "Boolean!"
                    ]
                }
            ],
            "triggerInstallAppsOnboardingStep": [
                168,
                {
                    "universalIdentifiers": [
                        1,
                        "[String!]!"
                    ],
                    "isAutoSkipped": [
                        7,
                        "Boolean!"
                    ]
                }
            ],
            "goBackToPreviousOnboardingStep": [
                167
            ],
            "deleteWorkspaceInvitation": [
                1,
                {
                    "appTokenId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "resendWorkspaceInvitation": [
                170,
                {
                    "appTokenId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "sendInvitations": [
                170,
                {
                    "emails": [
                        1,
                        "[String!]!"
                    ],
                    "roleId": [
                        2
                    ]
                }
            ],
            "createApprovedAccessDomain": [
                165,
                {
                    "input": [
                        466,
                        "CreateApprovedAccessDomainInput!"
                    ]
                }
            ],
            "deleteApprovedAccessDomain": [
                7,
                {
                    "input": [
                        467,
                        "DeleteApprovedAccessDomainInput!"
                    ]
                }
            ],
            "validateApprovedAccessDomain": [
                165,
                {
                    "input": [
                        468,
                        "ValidateApprovedAccessDomainInput!"
                    ]
                }
            ],
            "updateWorkspaceMemberRole": [
                37,
                {
                    "workspaceMemberId": [
                        2,
                        "UUID!"
                    ],
                    "roleId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "createOneRole": [
                50,
                {
                    "createRoleInput": [
                        469,
                        "CreateRoleInput!"
                    ]
                }
            ],
            "updateOneRole": [
                50,
                {
                    "updateRoleInput": [
                        470,
                        "UpdateRoleInput!"
                    ]
                }
            ],
            "deleteOneRole": [
                1,
                {
                    "roleId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "upsertObjectPermissions": [
                47,
                {
                    "upsertObjectPermissionsInput": [
                        472,
                        "UpsertObjectPermissionsInput!"
                    ]
                }
            ],
            "upsertPermissionFlags": [
                48,
                {
                    "upsertPermissionFlagsInput": [
                        474,
                        "UpsertPermissionFlagsInput!"
                    ]
                }
            ],
            "upsertFieldPermissions": [
                42,
                {
                    "upsertFieldPermissionsInput": [
                        475,
                        "UpsertFieldPermissionsInput!"
                    ]
                }
            ],
            "upsertRowLevelPermissionPredicates": [
                249,
                {
                    "input": [
                        477,
                        "UpsertRowLevelPermissionPredicatesInput!"
                    ]
                }
            ],
            "assignRoleToAgent": [
                7,
                {
                    "agentId": [
                        2,
                        "UUID!"
                    ],
                    "roleId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "removeRoleFromAgent": [
                7,
                {
                    "agentId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "createApiKey": [
                0,
                {
                    "input": [
                        480,
                        "CreateApiKeyInput!"
                    ]
                }
            ],
            "updateApiKey": [
                0,
                {
                    "input": [
                        481,
                        "UpdateApiKeyInput!"
                    ]
                }
            ],
            "revokeApiKey": [
                0,
                {
                    "input": [
                        482,
                        "RevokeApiKeyInput!"
                    ]
                }
            ],
            "assignRoleToApiKey": [
                7,
                {
                    "apiKeyId": [
                        2,
                        "UUID!"
                    ],
                    "roleId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "createViewFilterGroup": [
                57,
                {
                    "input": [
                        483,
                        "CreateViewFilterGroupInput!"
                    ]
                }
            ],
            "updateViewFilterGroup": [
                57,
                {
                    "id": [
                        1,
                        "String!"
                    ],
                    "input": [
                        484,
                        "UpdateViewFilterGroupInput!"
                    ]
                }
            ],
            "deleteViewFilterGroup": [
                7,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "destroyViewFilterGroup": [
                7,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "deleteConnectedAccount": [
                174,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "disconnectConnectedAccount": [
                174,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "activateWorkspace": [
                71,
                {
                    "data": [
                        485,
                        "ActivateWorkspaceInput!"
                    ]
                }
            ],
            "updateWorkspace": [
                71,
                {
                    "data": [
                        486,
                        "UpdateWorkspaceInput!"
                    ]
                }
            ],
            "updateWorkspaceAllowedIframeOrigins": [
                71,
                {
                    "data": [
                        487,
                        "UpdateWorkspaceAllowedIframeOriginsInput!"
                    ]
                }
            ],
            "deleteCurrentWorkspace": [
                71
            ],
            "checkCustomDomainValidRecords": [
                248
            ],
            "enrichWorkspaceCompany": [
                227
            ],
            "upgradeApplication": [
                7,
                {
                    "appRegistrationId": [
                        1,
                        "String!"
                    ],
                    "targetVersion": [
                        1,
                        "String!"
                    ]
                }
            ],
            "createApplicationRegistration": [
                207,
                {
                    "input": [
                        488,
                        "CreateApplicationRegistrationInput!"
                    ]
                }
            ],
            "updateApplicationRegistration": [
                78,
                {
                    "input": [
                        489,
                        "UpdateApplicationRegistrationInput!"
                    ]
                }
            ],
            "deleteApplicationRegistration": [
                7,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "rotateApplicationRegistrationClientSecret": [
                209,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "updateApplicationRegistrationVariable": [
                179,
                {
                    "input": [
                        491,
                        "UpdateApplicationRegistrationVariableInput!"
                    ]
                }
            ],
            "completeAppTarballUpload": [
                78,
                {
                    "fileId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "uploadAppTarball": [
                78,
                {
                    "file": [
                        402,
                        "Upload!"
                    ],
                    "universalIdentifier": [
                        1
                    ]
                }
            ],
            "claimApplicationRegistrationOwnership": [
                78,
                {
                    "applicationRegistrationId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "transferApplicationRegistrationOwnership": [
                78,
                {
                    "applicationRegistrationId": [
                        1,
                        "String!"
                    ],
                    "targetWorkspaceSubdomain": [
                        1,
                        "String!"
                    ]
                }
            ],
            "grantApplicationCapabilities": [
                226,
                {
                    "input": [
                        493,
                        "GrantApplicationCapabilitiesInput!"
                    ]
                }
            ],
            "installMarketplaceApp": [
                7,
                {
                    "universalIdentifier": [
                        1,
                        "String!"
                    ],
                    "version": [
                        1
                    ]
                }
            ],
            "installApplication": [
                51,
                {
                    "universalIdentifier": [
                        1,
                        "String!"
                    ],
                    "version": [
                        1
                    ]
                }
            ],
            "triggerInstallApplicationJob": [
                224,
                {
                    "input": [
                        494,
                        "TriggerInstallApplicationJobInput!"
                    ]
                }
            ],
            "triggerUninstallApplicationJob": [
                225,
                {
                    "input": [
                        495,
                        "TriggerUninstallApplicationJobInput!"
                    ]
                }
            ],
            "updateApplication": [
                51,
                {
                    "id": [
                        2,
                        "UUID!"
                    ],
                    "input": [
                        496,
                        "UpdateApplicationInput!"
                    ]
                }
            ],
            "uninstallApplication": [
                7,
                {
                    "universalIdentifier": [
                        1,
                        "String!"
                    ]
                }
            ],
            "syncMarketplaceCatalog": [
                7
            ],
            "runApplicationHealthCheck": [
                217,
                {
                    "applicationId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "createOneField": [
                230,
                {
                    "input": [
                        497,
                        "CreateOneFieldMetadataInput!"
                    ]
                }
            ],
            "updateOneField": [
                230,
                {
                    "input": [
                        499,
                        "UpdateOneFieldMetadataInput!"
                    ]
                }
            ],
            "deleteOneField": [
                230,
                {
                    "input": [
                        501,
                        "DeleteOneFieldInput!"
                    ]
                }
            ],
            "createViewGroup": [
                61,
                {
                    "input": [
                        502,
                        "CreateViewGroupInput!"
                    ]
                }
            ],
            "createManyViewGroups": [
                61,
                {
                    "inputs": [
                        502,
                        "[CreateViewGroupInput!]!"
                    ]
                }
            ],
            "updateViewGroup": [
                61,
                {
                    "input": [
                        503,
                        "UpdateViewGroupInput!"
                    ]
                }
            ],
            "updateManyViewGroups": [
                61,
                {
                    "inputs": [
                        503,
                        "[UpdateViewGroupInput!]!"
                    ]
                }
            ],
            "deleteViewGroup": [
                61,
                {
                    "input": [
                        505,
                        "DeleteViewGroupInput!"
                    ]
                }
            ],
            "destroyViewGroup": [
                61,
                {
                    "input": [
                        506,
                        "DestroyViewGroupInput!"
                    ]
                }
            ],
            "sendMessageCampaign": [
                308,
                {
                    "input": [
                        507,
                        "SendMessageCampaignInput!"
                    ]
                }
            ],
            "cancelMessageCampaign": [
                306,
                {
                    "input": [
                        508,
                        "CancelMessageCampaignInput!"
                    ]
                }
            ],
            "sendMessageCampaignTest": [
                307,
                {
                    "input": [
                        509,
                        "SendMessageCampaignTestInput!"
                    ]
                }
            ],
            "duplicateMessageList": [
                309,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "createMessageSuppression": [
                310,
                {
                    "input": [
                        510,
                        "CreateMessageSuppressionInput!"
                    ]
                }
            ],
            "deleteMessageSuppression": [
                7,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "createUnsubscribeTopic": [
                314,
                {
                    "input": [
                        511,
                        "CreateUnsubscribeTopicInput!"
                    ]
                }
            ],
            "updateUnsubscribeTopic": [
                314,
                {
                    "input": [
                        512,
                        "UpdateUnsubscribeTopicInput!"
                    ]
                }
            ],
            "deleteUnsubscribeTopic": [
                7,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "updateMessageChannel": [
                294,
                {
                    "input": [
                        513,
                        "UpdateMessageChannelInput!"
                    ]
                }
            ],
            "createEmailGroupChannel": [
                304,
                {
                    "input": [
                        515,
                        "CreateEmailGroupChannelInput!"
                    ]
                }
            ],
            "updateEmailGroupChannel": [
                294,
                {
                    "input": [
                        516,
                        "UpdateEmailGroupChannelInput!"
                    ]
                }
            ],
            "deleteEmailGroupChannel": [
                294,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "createAppMessageChannel": [
                294,
                {
                    "input": [
                        517,
                        "CreateAppMessageChannelInput!"
                    ]
                }
            ],
            "updateAppMessageChannel": [
                294,
                {
                    "input": [
                        518,
                        "UpdateAppMessageChannelInput!"
                    ]
                }
            ],
            "deleteAppMessageChannel": [
                294,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "ingestAppMessages": [
                303,
                {
                    "input": [
                        519,
                        "IngestAppMessagesInput!"
                    ]
                }
            ],
            "createEmailingDomain": [
                290,
                {
                    "input": [
                        523,
                        "CreateEmailingDomainInput!"
                    ]
                }
            ],
            "deleteEmailingDomain": [
                7,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "verifyEmailingDomain": [
                290,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "runAgent": [
                327,
                {
                    "input": [
                        524,
                        "RunAgentInput!"
                    ]
                }
            ],
            "createWebhook": [
                325,
                {
                    "input": [
                        528,
                        "CreateWebhookInput!"
                    ]
                }
            ],
            "updateWebhook": [
                325,
                {
                    "input": [
                        529,
                        "UpdateWebhookInput!"
                    ]
                }
            ],
            "deleteWebhook": [
                325,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "updateMessageFolder": [
                365,
                {
                    "input": [
                        531,
                        "UpdateMessageFolderInput!"
                    ]
                }
            ],
            "updateMessageFolders": [
                365,
                {
                    "input": [
                        533,
                        "UpdateMessageFoldersInput!"
                    ]
                }
            ],
            "updateCalendarChannel": [
                360,
                {
                    "input": [
                        534,
                        "UpdateCalendarChannelInput!"
                    ]
                }
            ],
            "setAppKeyValue": [
                358,
                {
                    "input": [
                        536,
                        "SetAppKeyValueInput!"
                    ]
                }
            ],
            "deleteAppKeyValue": [
                7,
                {
                    "key": [
                        1,
                        "String!"
                    ],
                    "scope": [
                        359
                    ]
                }
            ],
            "enqueueJob": [
                356,
                {
                    "input": [
                        537,
                        "EnqueueJobInput!"
                    ]
                }
            ],
            "enqueueJobs": [
                357,
                {
                    "input": [
                        538,
                        "EnqueueJobsInput!"
                    ]
                }
            ],
            "reportAppConnectionAuthFailure": [
                7,
                {
                    "input": [
                        540,
                        "ReportAppConnectionAuthFailureInput!"
                    ]
                }
            ],
            "createChatThread": [
                340
            ],
            "sendChatMessage": [
                345,
                {
                    "threadId": [
                        2,
                        "UUID!"
                    ],
                    "text": [
                        1,
                        "String!"
                    ],
                    "messageId": [
                        2,
                        "UUID!"
                    ],
                    "browsingContext": [
                        8
                    ],
                    "modelId": [
                        1
                    ],
                    "fileAttachments": [
                        541,
                        "[FileAttachmentInput!]"
                    ]
                }
            ],
            "retryChatMessage": [
                345,
                {
                    "threadId": [
                        2,
                        "UUID!"
                    ],
                    "modelId": [
                        1
                    ]
                }
            ],
            "stopAgentChatStream": [
                7,
                {
                    "threadId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "deleteQueuedChatMessage": [
                7,
                {
                    "messageId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "startWorkspaceSetupChat": [
                348,
                {
                    "companyContext": [
                        8
                    ],
                    "personContext": [
                        8
                    ]
                }
            ],
            "sendInboxMessage": [
                347,
                {
                    "input": [
                        542,
                        "SendInboxMessageInput!"
                    ]
                }
            ],
            "createSkill": [
                339,
                {
                    "input": [
                        543,
                        "CreateSkillInput!"
                    ]
                }
            ],
            "updateSkill": [
                339,
                {
                    "input": [
                        544,
                        "UpdateSkillInput!"
                    ]
                }
            ],
            "deleteSkill": [
                339,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "activateSkill": [
                339,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "deactivateSkill": [
                339,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "evaluateAgentTurn": [
                353,
                {
                    "turnId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "runEvaluationInput": [
                354,
                {
                    "agentId": [
                        2,
                        "UUID!"
                    ],
                    "input": [
                        1,
                        "String!"
                    ]
                }
            ],
            "createValidationRule": [
                372,
                {
                    "input": [
                        545,
                        "CreateValidationRuleInput!"
                    ]
                }
            ],
            "updateValidationRule": [
                372,
                {
                    "input": [
                        546,
                        "UpdateValidationRuleInput!"
                    ]
                }
            ],
            "deleteValidationRule": [
                372,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "updateTimelineActivityType": [
                371,
                {
                    "input": [
                        548,
                        "UpdateTimelineActivityTypeInput!"
                    ]
                }
            ],
            "resetTimelineActivityType": [
                371,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "duplicateDashboard": [
                337,
                {
                    "id": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "getLoginTokenFromCredentials": [
                268,
                {
                    "email": [
                        1,
                        "String!"
                    ],
                    "password": [
                        1,
                        "String!"
                    ],
                    "captchaToken": [
                        1
                    ],
                    "locale": [
                        1
                    ],
                    "verifyEmailRedirectPath": [
                        1
                    ],
                    "origin": [
                        1,
                        "String!"
                    ]
                }
            ],
            "signIn": [
                256,
                {
                    "email": [
                        1,
                        "String!"
                    ],
                    "password": [
                        1,
                        "String!"
                    ],
                    "captchaToken": [
                        1
                    ],
                    "locale": [
                        1
                    ],
                    "verifyEmailRedirectPath": [
                        1
                    ]
                }
            ],
            "verifyEmailAndGetLoginToken": [
                263,
                {
                    "emailVerificationToken": [
                        1,
                        "String!"
                    ],
                    "email": [
                        1,
                        "String!"
                    ],
                    "captchaToken": [
                        1
                    ],
                    "origin": [
                        1,
                        "String!"
                    ]
                }
            ],
            "verifyEmailAndGetWorkspaceAgnosticToken": [
                256,
                {
                    "emailVerificationToken": [
                        1,
                        "String!"
                    ],
                    "email": [
                        1,
                        "String!"
                    ],
                    "captchaToken": [
                        1
                    ]
                }
            ],
            "getAuthTokensFromOTP": [
                267,
                {
                    "otp": [
                        1,
                        "String!"
                    ],
                    "loginToken": [
                        1,
                        "String!"
                    ],
                    "captchaToken": [
                        1
                    ],
                    "origin": [
                        1,
                        "String!"
                    ]
                }
            ],
            "signUp": [
                256,
                {
                    "email": [
                        1,
                        "String!"
                    ],
                    "password": [
                        1,
                        "String!"
                    ],
                    "captchaToken": [
                        1
                    ],
                    "locale": [
                        1
                    ],
                    "verifyEmailRedirectPath": [
                        1
                    ]
                }
            ],
            "signUpInWorkspace": [
                260,
                {
                    "email": [
                        1,
                        "String!"
                    ],
                    "password": [
                        1,
                        "String!"
                    ],
                    "workspaceId": [
                        2
                    ],
                    "workspaceInviteHash": [
                        1
                    ],
                    "workspacePersonalInviteToken": [
                        1
                    ],
                    "captchaToken": [
                        1
                    ],
                    "locale": [
                        1
                    ],
                    "verifyEmailRedirectPath": [
                        1
                    ]
                }
            ],
            "signUpInNewWorkspace": [
                260,
                {
                    "input": [
                        549
                    ]
                }
            ],
            "uploadNewWorkspaceLogo": [
                144,
                {
                    "workspaceId": [
                        1,
                        "String!"
                    ],
                    "file": [
                        402,
                        "Upload!"
                    ]
                }
            ],
            "createNewWorkspaceLogoUpload": [
                145,
                {
                    "workspaceId": [
                        1,
                        "String!"
                    ],
                    "filename": [
                        1,
                        "String!"
                    ],
                    "size": [
                        14,
                        "Float!"
                    ]
                }
            ],
            "completeNewWorkspaceLogoUpload": [
                144,
                {
                    "workspaceId": [
                        1,
                        "String!"
                    ],
                    "fileId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "generateTransientToken": [
                261
            ],
            "getAuthTokensFromLoginToken": [
                267,
                {
                    "loginToken": [
                        1,
                        "String!"
                    ],
                    "origin": [
                        1,
                        "String!"
                    ]
                }
            ],
            "getAuthTokensFromSSOExchangeToken": [
                267,
                {
                    "ssoExchangeToken": [
                        1,
                        "String!"
                    ]
                }
            ],
            "authorizeApp": [
                254,
                {
                    "clientId": [
                        1,
                        "String!"
                    ],
                    "codeChallenge": [
                        1
                    ],
                    "redirectUrl": [
                        1,
                        "String!"
                    ],
                    "state": [
                        1
                    ],
                    "scope": [
                        1
                    ],
                    "issuer": [
                        1
                    ]
                }
            ],
            "renewToken": [
                267,
                {
                    "appToken": [
                        1,
                        "String!"
                    ]
                }
            ],
            "signOut": [
                7,
                {
                    "refreshToken": [
                        1
                    ]
                }
            ],
            "generateApiKeyToken": [
                266,
                {
                    "apiKeyId": [
                        2,
                        "UUID!"
                    ],
                    "expiresAt": [
                        1,
                        "String!"
                    ]
                }
            ],
            "generatePlaygroundToken": [
                10
            ],
            "emailPasswordResetLink": [
                257,
                {
                    "email": [
                        1,
                        "String!"
                    ],
                    "workspaceId": [
                        2
                    ],
                    "captchaToken": [
                        1
                    ]
                }
            ],
            "updatePasswordViaResetToken": [
                258,
                {
                    "passwordResetToken": [
                        1,
                        "String!"
                    ],
                    "newPassword": [
                        1,
                        "String!"
                    ]
                }
            ],
            "initiateOTPProvisioning": [
                252,
                {
                    "loginToken": [
                        1,
                        "String!"
                    ],
                    "origin": [
                        1,
                        "String!"
                    ]
                }
            ],
            "initiateOTPProvisioningForAuthenticatedUser": [
                252
            ],
            "deleteTwoFactorAuthenticationMethod": [
                251,
                {
                    "twoFactorAuthenticationMethodId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "verifyTwoFactorAuthenticationMethodForAuthenticatedUser": [
                253,
                {
                    "otp": [
                        1,
                        "String!"
                    ]
                }
            ],
            "deleteUser": [
                75
            ],
            "deleteUserFromWorkspace": [
                53,
                {
                    "workspaceMemberIdToDelete": [
                        1,
                        "String!"
                    ]
                }
            ],
            "updateWorkspaceMemberSettings": [
                7,
                {
                    "input": [
                        550,
                        "UpdateWorkspaceMemberSettingsInput!"
                    ]
                }
            ],
            "updateUserEmail": [
                7,
                {
                    "newEmail": [
                        1,
                        "String!"
                    ],
                    "verifyEmailRedirectPath": [
                        1
                    ]
                }
            ],
            "resendEmailVerificationToken": [
                211,
                {
                    "email": [
                        1,
                        "String!"
                    ],
                    "origin": [
                        1,
                        "String!"
                    ]
                }
            ],
            "impersonate": [
                271,
                {
                    "userId": [
                        2,
                        "UUID!"
                    ],
                    "workspaceId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "stopImpersonation": [
                272
            ],
            "createCalendarEvent": [
                329,
                {
                    "input": [
                        551,
                        "CreateCalendarEventInput!"
                    ]
                }
            ],
            "sendEmail": [
                350,
                {
                    "input": [
                        552,
                        "SendEmailInput!"
                    ]
                }
            ],
            "startChannelSync": [
                328,
                {
                    "connectedAccountId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "saveImapSmtpCaldavAccount": [
                322,
                {
                    "handle": [
                        1,
                        "String!"
                    ],
                    "connectionParameters": [
                        554,
                        "EmailAccountConnectionParameters!"
                    ],
                    "id": [
                        2
                    ]
                }
            ],
            "updateLabPublicFeatureFlag": [
                176,
                {
                    "input": [
                        556,
                        "UpdateLabPublicFeatureFlagInput!"
                    ]
                }
            ],
            "createPublicDomain": [
                288,
                {
                    "domain": [
                        1,
                        "String!"
                    ],
                    "applicationId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "deletePublicDomain": [
                7,
                {
                    "domain": [
                        1,
                        "String!"
                    ]
                }
            ],
            "checkPublicDomainValidRecords": [
                248,
                {
                    "domain": [
                        1,
                        "String!"
                    ]
                }
            ],
            "createDevelopmentApplication": [
                286,
                {
                    "universalIdentifier": [
                        1,
                        "String!"
                    ],
                    "name": [
                        1,
                        "String!"
                    ]
                }
            ],
            "syncApplication": [
                287,
                {
                    "manifest": [
                        8,
                        "JSON!"
                    ],
                    "dryRun": [
                        7
                    ],
                    "inferDeletionFromMissingEntities": [
                        7
                    ]
                }
            ],
            "uploadApplicationFile": [
                279,
                {
                    "file": [
                        402,
                        "Upload!"
                    ],
                    "applicationUniversalIdentifier": [
                        1,
                        "String!"
                    ],
                    "fileFolder": [
                        283,
                        "FileFolder!"
                    ],
                    "filePath": [
                        1,
                        "String!"
                    ]
                }
            ],
            "createApplicationFileUploads": [
                285,
                {
                    "applicationUniversalIdentifier": [
                        1,
                        "String!"
                    ],
                    "files": [
                        557,
                        "[ApplicationFileUploadRequestInput!]!"
                    ]
                }
            ],
            "completeApplicationFileUploads": [
                281,
                {
                    "applicationUniversalIdentifier": [
                        1,
                        "String!"
                    ],
                    "fileIds": [
                        2,
                        "[UUID!]!"
                    ]
                }
            ],
            "revokeApplicationAuthorization": [
                7,
                {
                    "applicationAuthorizationId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "renewApplicationToken": [
                11,
                {
                    "applicationRefreshToken": [
                        1,
                        "String!"
                    ]
                }
            ],
            "__typename": [
                1
            ]
        },
        "AddQuerySubscriptionInput": {
            "eventStreamId": [
                1
            ],
            "queryId": [
                1
            ],
            "operationSignature": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "RemoveQueryFromEventStreamInput": {
            "eventStreamId": [
                1
            ],
            "queryId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RecordSharePrincipalInput": {
            "workspaceMemberId": [
                2
            ],
            "roleId": [
                2
            ],
            "everyone": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "CreateNavigationMenuItemInput": {
            "id": [
                2
            ],
            "userWorkspaceId": [
                2
            ],
            "targetRecordId": [
                2
            ],
            "targetObjectMetadataId": [
                2
            ],
            "viewId": [
                2
            ],
            "type": [
                148
            ],
            "name": [
                1
            ],
            "link": [
                1
            ],
            "icon": [
                1
            ],
            "color": [
                1
            ],
            "folderId": [
                2
            ],
            "pageLayoutId": [
                2
            ],
            "position": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "UpdateOneNavigationMenuItemInput": {
            "id": [
                2
            ],
            "update": [
                401
            ],
            "__typename": [
                1
            ]
        },
        "UpdateNavigationMenuItemInput": {
            "folderId": [
                2
            ],
            "position": [
                14
            ],
            "name": [
                1
            ],
            "link": [
                1
            ],
            "icon": [
                1
            ],
            "color": [
                1
            ],
            "pageLayoutId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "Upload": {},
        "CreateUsageLimitInput": {
            "resourceType": [
                137
            ],
            "operationType": [
                138
            ],
            "spenderType": [
                1
            ],
            "spenderId": [
                1
            ],
            "limitKind": [
                1
            ],
            "periodCount": [
                30
            ],
            "periodUnit": [
                1
            ],
            "meter": [
                1
            ],
            "limitValue": [
                141
            ],
            "burstValue": [
                141
            ],
            "__typename": [
                1
            ]
        },
        "UpdateUsageLimitInput": {
            "id": [
                2
            ],
            "payload": [
                403
            ],
            "__typename": [
                1
            ]
        },
        "CreatePageLayoutWidgetInput": {
            "pageLayoutTabId": [
                2
            ],
            "title": [
                1
            ],
            "type": [
                84
            ],
            "objectMetadataId": [
                2
            ],
            "position": [
                8
            ],
            "configuration": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "UpdatePageLayoutWidgetInput": {
            "pageLayoutTabId": [
                2
            ],
            "title": [
                1
            ],
            "type": [
                84
            ],
            "objectMetadataId": [
                2
            ],
            "position": [
                8
            ],
            "configuration": [
                8
            ],
            "conditionalDisplay": [
                8
            ],
            "conditionalAvailabilityExpression": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreatePageLayoutTabInput": {
            "title": [
                1
            ],
            "position": [
                14
            ],
            "pageLayoutId": [
                2
            ],
            "layoutMode": [
                87
            ],
            "__typename": [
                1
            ]
        },
        "UpdatePageLayoutTabInput": {
            "title": [
                1
            ],
            "position": [
                14
            ],
            "icon": [
                1
            ],
            "layoutMode": [
                87
            ],
            "__typename": [
                1
            ]
        },
        "CreatePageLayoutInput": {
            "name": [
                1
            ],
            "type": [
                131
            ],
            "objectMetadataId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdatePageLayoutInput": {
            "name": [
                1
            ],
            "type": [
                131
            ],
            "objectMetadataId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdatePageLayoutWithTabsInput": {
            "name": [
                1
            ],
            "type": [
                131
            ],
            "objectMetadataId": [
                2
            ],
            "isFirstTabPinned": [
                7
            ],
            "tabs": [
                412
            ],
            "__typename": [
                1
            ]
        },
        "UpdatePageLayoutTabWithWidgetsInput": {
            "id": [
                2
            ],
            "title": [
                1
            ],
            "position": [
                14
            ],
            "icon": [
                1
            ],
            "layoutMode": [
                87
            ],
            "widgets": [
                413
            ],
            "__typename": [
                1
            ]
        },
        "UpdatePageLayoutWidgetWithIdInput": {
            "id": [
                2
            ],
            "pageLayoutTabId": [
                2
            ],
            "title": [
                1
            ],
            "type": [
                84
            ],
            "objectMetadataId": [
                2
            ],
            "position": [
                8
            ],
            "configuration": [
                8
            ],
            "conditionalDisplay": [
                8
            ],
            "conditionalAvailabilityExpression": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateViewInput": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "objectMetadataId": [
                2
            ],
            "type": [
                66
            ],
            "key": [
                67
            ],
            "icon": [
                1
            ],
            "position": [
                14
            ],
            "isCompact": [
                7
            ],
            "shouldHideEmptyGroups": [
                7
            ],
            "kanbanColumnWidth": [
                30
            ],
            "groupLoadLimit": [
                30
            ],
            "openRecordIn": [
                68
            ],
            "kanbanAggregateOperation": [
                56
            ],
            "kanbanAggregateOperationFieldMetadataId": [
                2
            ],
            "anyFieldFilterValue": [
                1
            ],
            "calendarLayout": [
                69
            ],
            "calendarFieldMetadataId": [
                2
            ],
            "calendarEndFieldMetadataId": [
                2
            ],
            "mainGroupByFieldMetadataId": [
                2
            ],
            "visibility": [
                70
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewInput": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "type": [
                66
            ],
            "icon": [
                1
            ],
            "position": [
                14
            ],
            "isCompact": [
                7
            ],
            "openRecordIn": [
                68
            ],
            "kanbanAggregateOperation": [
                56
            ],
            "kanbanAggregateOperationFieldMetadataId": [
                2
            ],
            "anyFieldFilterValue": [
                1
            ],
            "calendarLayout": [
                69
            ],
            "calendarFieldMetadataId": [
                2
            ],
            "calendarEndFieldMetadataId": [
                2
            ],
            "visibility": [
                70
            ],
            "mainGroupByFieldMetadataId": [
                2
            ],
            "shouldHideEmptyGroups": [
                7
            ],
            "kanbanColumnWidth": [
                30
            ],
            "groupLoadLimit": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "UpsertViewWidgetInput": {
            "widgetId": [
                2
            ],
            "view": [
                417
            ],
            "viewFields": [
                418
            ],
            "viewFilters": [
                419
            ],
            "viewFilterGroups": [
                420
            ],
            "viewSorts": [
                421
            ],
            "__typename": [
                1
            ]
        },
        "UpsertViewWidgetViewSettingsInput": {
            "type": [
                66
            ],
            "mainGroupByFieldMetadataId": [
                2
            ],
            "shouldHideEmptyGroups": [
                7
            ],
            "openRecordIn": [
                68
            ],
            "kanbanAggregateOperation": [
                56
            ],
            "kanbanAggregateOperationFieldMetadataId": [
                2
            ],
            "kanbanColumnWidth": [
                30
            ],
            "calendarLayout": [
                69
            ],
            "calendarFieldMetadataId": [
                2
            ],
            "calendarEndFieldMetadataId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpsertViewWidgetViewFieldInput": {
            "viewFieldId": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "isVisible": [
                7
            ],
            "position": [
                14
            ],
            "size": [
                14
            ],
            "aggregateOperation": [
                56
            ],
            "__typename": [
                1
            ]
        },
        "UpsertViewWidgetViewFilterInput": {
            "id": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "operand": [
                60
            ],
            "value": [
                8
            ],
            "viewFilterGroupId": [
                2
            ],
            "positionInViewFilterGroup": [
                14
            ],
            "subFieldName": [
                1
            ],
            "relationTargetFieldMetadataId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpsertViewWidgetViewFilterGroupInput": {
            "id": [
                2
            ],
            "parentViewFilterGroupId": [
                2
            ],
            "logicalOperator": [
                58
            ],
            "positionInViewFilterGroup": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "UpsertViewWidgetViewSortInput": {
            "id": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "direction": [
                63
            ],
            "__typename": [
                1
            ]
        },
        "CreateViewSortInput": {
            "id": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "direction": [
                63
            ],
            "subFieldName": [
                1
            ],
            "viewId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewSortInput": {
            "id": [
                2
            ],
            "update": [
                424
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewSortInputUpdates": {
            "direction": [
                63
            ],
            "subFieldName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "DeleteViewSortInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "DestroyViewSortInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "CreateViewFilterInput": {
            "id": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "operand": [
                60
            ],
            "value": [
                8
            ],
            "viewFilterGroupId": [
                2
            ],
            "positionInViewFilterGroup": [
                14
            ],
            "subFieldName": [
                1
            ],
            "relationTargetFieldMetadataId": [
                2
            ],
            "viewId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewFilterInput": {
            "id": [
                2
            ],
            "update": [
                429
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewFilterInputUpdates": {
            "fieldMetadataId": [
                2
            ],
            "operand": [
                60
            ],
            "value": [
                8
            ],
            "viewFilterGroupId": [
                2
            ],
            "positionInViewFilterGroup": [
                14
            ],
            "subFieldName": [
                1
            ],
            "relationTargetFieldMetadataId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "DeleteViewFilterInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "DestroyViewFilterInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewFieldInput": {
            "id": [
                2
            ],
            "update": [
                433
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewFieldInputUpdates": {
            "isVisible": [
                7
            ],
            "size": [
                14
            ],
            "position": [
                14
            ],
            "aggregateOperation": [
                56
            ],
            "viewFieldGroupId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "CreateViewFieldInput": {
            "id": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "viewId": [
                2
            ],
            "isVisible": [
                7
            ],
            "size": [
                14
            ],
            "position": [
                14
            ],
            "aggregateOperation": [
                56
            ],
            "viewFieldGroupId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "DeleteViewFieldInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "DestroyViewFieldInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewFieldGroupInput": {
            "id": [
                2
            ],
            "update": [
                438
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewFieldGroupInputUpdates": {
            "name": [
                1
            ],
            "position": [
                14
            ],
            "isVisible": [
                7
            ],
            "deletedAt": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateViewFieldGroupInput": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "viewId": [
                2
            ],
            "position": [
                14
            ],
            "isVisible": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "DeleteViewFieldGroupInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "DestroyViewFieldGroupInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpsertFieldsWidgetInput": {
            "widgetId": [
                2
            ],
            "groups": [
                443
            ],
            "fields": [
                444
            ],
            "__typename": [
                1
            ]
        },
        "UpsertFieldsWidgetGroupInput": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "position": [
                14
            ],
            "isVisible": [
                7
            ],
            "fields": [
                444
            ],
            "__typename": [
                1
            ]
        },
        "UpsertFieldsWidgetFieldInput": {
            "viewFieldId": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "isVisible": [
                7
            ],
            "position": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "CreateAgentInput": {
            "name": [
                1
            ],
            "label": [
                1
            ],
            "icon": [
                1
            ],
            "description": [
                1
            ],
            "prompt": [
                1
            ],
            "modelId": [
                1
            ],
            "roleId": [
                2
            ],
            "responseFormat": [
                8
            ],
            "modelConfiguration": [
                8
            ],
            "evaluationInputs": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateAgentInput": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "label": [
                1
            ],
            "icon": [
                1
            ],
            "description": [
                1
            ],
            "prompt": [
                1
            ],
            "modelId": [
                1
            ],
            "roleId": [
                2
            ],
            "responseFormat": [
                8
            ],
            "modelConfiguration": [
                8
            ],
            "evaluationInputs": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateOneObjectInput": {
            "object": [
                448
            ],
            "__typename": [
                1
            ]
        },
        "CreateObjectInput": {
            "nameSingular": [
                1
            ],
            "namePlural": [
                1
            ],
            "labelSingular": [
                1
            ],
            "labelPlural": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "shortcut": [
                1
            ],
            "color": [
                1
            ],
            "skipNameField": [
                7
            ],
            "isRemote": [
                7
            ],
            "primaryKeyColumnType": [
                1
            ],
            "primaryKeyFieldMetadataSettings": [
                8
            ],
            "isLabelSyncedWithName": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "DeleteOneObjectInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateOneObjectInput": {
            "update": [
                451
            ],
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateObjectPayload": {
            "labelSingular": [
                1
            ],
            "labelPlural": [
                1
            ],
            "nameSingular": [
                1
            ],
            "namePlural": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "shortcut": [
                1
            ],
            "color": [
                1
            ],
            "isActive": [
                7
            ],
            "labelIdentifierFieldMetadataId": [
                2
            ],
            "imageIdentifierFieldMetadataId": [
                2
            ],
            "isLabelSyncedWithName": [
                7
            ],
            "isSearchable": [
                7
            ],
            "openRecordIn": [
                25
            ],
            "readability": [
                26
            ],
            "sharingReach": [
                27
            ],
            "translations": [
                452
            ],
            "__typename": [
                1
            ]
        },
        "MetadataTranslationOverrideInput": {
            "locale": [
                1
            ],
            "property": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateOneIndexInput": {
            "index": [
                454
            ],
            "__typename": [
                1
            ]
        },
        "CreateIndexInput": {
            "objectMetadataId": [
                2
            ],
            "fields": [
                455
            ],
            "indexType": [
                239
            ],
            "__typename": [
                1
            ]
        },
        "CreateIndexFieldInput": {
            "fieldMetadataId": [
                2
            ],
            "subFieldName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "DeleteOneIndexInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "CreateLogicFunctionFromSourceInput": {
            "id": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "timeoutSeconds": [
                14
            ],
            "source": [
                8
            ],
            "cronTriggerSettings": [
                8
            ],
            "databaseEventTriggerSettings": [
                8
            ],
            "httpRouteTriggerSettings": [
                8
            ],
            "serverRouteTriggerSettings": [
                8
            ],
            "toolTriggerSettings": [
                8
            ],
            "workflowActionTriggerSettings": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "ExecuteOneLogicFunctionInput": {
            "id": [
                2
            ],
            "payload": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "UpdateLogicFunctionFromSourceInput": {
            "id": [
                2
            ],
            "update": [
                460
            ],
            "__typename": [
                1
            ]
        },
        "UpdateLogicFunctionFromSourceInputUpdates": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "timeoutSeconds": [
                14
            ],
            "sourceHandlerCode": [
                1
            ],
            "handlerName": [
                1
            ],
            "sourceHandlerPath": [
                1
            ],
            "cronTriggerSettings": [
                8
            ],
            "databaseEventTriggerSettings": [
                8
            ],
            "httpRouteTriggerSettings": [
                8
            ],
            "toolTriggerSettings": [
                8
            ],
            "workflowActionTriggerSettings": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "CreateCommandMenuItemInput": {
            "workflowVersionId": [
                2
            ],
            "coreWorkflowVersionId": [
                2
            ],
            "frontComponentId": [
                2
            ],
            "engineComponentKey": [
                15
            ],
            "label": [
                1
            ],
            "icon": [
                1
            ],
            "shortLabel": [
                1
            ],
            "position": [
                14
            ],
            "isPinned": [
                7
            ],
            "availabilityType": [
                16
            ],
            "hotKeys": [
                1
            ],
            "conditionalAvailabilityExpression": [
                1
            ],
            "conditionalPinnedExpression": [
                1
            ],
            "availabilityObjectMetadataId": [
                2
            ],
            "payload": [
                8
            ],
            "navigationTargetObjectMetadataId": [
                2
            ],
            "pageLayoutId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateCommandMenuItemInput": {
            "id": [
                2
            ],
            "label": [
                1
            ],
            "icon": [
                1
            ],
            "shortLabel": [
                1
            ],
            "position": [
                14
            ],
            "isPinned": [
                7
            ],
            "availabilityType": [
                16
            ],
            "availabilityObjectMetadataId": [
                2
            ],
            "engineComponentKey": [
                15
            ],
            "hotKeys": [
                1
            ],
            "pageLayoutId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "CreateFrontComponentInput": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "sourceComponentPath": [
                1
            ],
            "builtComponentPath": [
                1
            ],
            "componentName": [
                1
            ],
            "builtComponentChecksum": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateFrontComponentInput": {
            "id": [
                2
            ],
            "update": [
                465
            ],
            "__typename": [
                1
            ]
        },
        "UpdateFrontComponentInputUpdates": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateApprovedAccessDomainInput": {
            "domain": [
                1
            ],
            "email": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "DeleteApprovedAccessDomainInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "ValidateApprovedAccessDomainInput": {
            "validationToken": [
                1
            ],
            "approvedAccessDomainId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "CreateRoleInput": {
            "id": [
                1
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "canUpdateAllSettings": [
                7
            ],
            "canAccessAllTools": [
                7
            ],
            "canReadAllObjectRecords": [
                7
            ],
            "canUpdateAllObjectRecords": [
                7
            ],
            "canSoftDeleteAllObjectRecords": [
                7
            ],
            "canDestroyAllObjectRecords": [
                7
            ],
            "canBeAssignedToUsers": [
                7
            ],
            "canBeAssignedToAgents": [
                7
            ],
            "canBeAssignedToApiKeys": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "UpdateRoleInput": {
            "update": [
                471
            ],
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateRolePayload": {
            "label": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "canUpdateAllSettings": [
                7
            ],
            "canAccessAllTools": [
                7
            ],
            "canReadAllObjectRecords": [
                7
            ],
            "canUpdateAllObjectRecords": [
                7
            ],
            "canSoftDeleteAllObjectRecords": [
                7
            ],
            "canDestroyAllObjectRecords": [
                7
            ],
            "canBeAssignedToUsers": [
                7
            ],
            "canBeAssignedToAgents": [
                7
            ],
            "canBeAssignedToApiKeys": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "UpsertObjectPermissionsInput": {
            "roleId": [
                2
            ],
            "objectPermissions": [
                473
            ],
            "__typename": [
                1
            ]
        },
        "ObjectPermissionInput": {
            "objectMetadataId": [
                2
            ],
            "canReadObjectRecords": [
                7
            ],
            "canUpdateObjectRecords": [
                7
            ],
            "canSoftDeleteObjectRecords": [
                7
            ],
            "canDestroyObjectRecords": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "UpsertPermissionFlagsInput": {
            "roleId": [
                2
            ],
            "permissionFlagKeys": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpsertFieldPermissionsInput": {
            "roleId": [
                2
            ],
            "fieldPermissions": [
                476
            ],
            "__typename": [
                1
            ]
        },
        "FieldPermissionInput": {
            "objectMetadataId": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "canReadFieldValue": [
                7
            ],
            "canUpdateFieldValue": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "UpsertRowLevelPermissionPredicatesInput": {
            "roleId": [
                2
            ],
            "objectMetadataId": [
                2
            ],
            "predicates": [
                478
            ],
            "predicateGroups": [
                479
            ],
            "__typename": [
                1
            ]
        },
        "RowLevelPermissionPredicateInput": {
            "id": [
                2
            ],
            "fieldMetadataId": [
                2
            ],
            "operand": [
                46
            ],
            "value": [
                8
            ],
            "subFieldName": [
                1
            ],
            "workspaceMemberFieldMetadataId": [
                1
            ],
            "workspaceMemberSubFieldName": [
                1
            ],
            "rowLevelPermissionPredicateGroupId": [
                2
            ],
            "positionInRowLevelPermissionPredicateGroup": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "RowLevelPermissionPredicateGroupInput": {
            "id": [
                2
            ],
            "objectMetadataId": [
                2
            ],
            "parentRowLevelPermissionPredicateGroupId": [
                2
            ],
            "logicalOperator": [
                44
            ],
            "positionInRowLevelPermissionPredicateGroup": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "CreateApiKeyInput": {
            "name": [
                1
            ],
            "expiresAt": [
                1
            ],
            "revokedAt": [
                1
            ],
            "roleId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateApiKeyInput": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "expiresAt": [
                1
            ],
            "revokedAt": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RevokeApiKeyInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "CreateViewFilterGroupInput": {
            "id": [
                2
            ],
            "parentViewFilterGroupId": [
                2
            ],
            "logicalOperator": [
                58
            ],
            "positionInViewFilterGroup": [
                14
            ],
            "viewId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewFilterGroupInput": {
            "id": [
                2
            ],
            "parentViewFilterGroupId": [
                2
            ],
            "logicalOperator": [
                58
            ],
            "positionInViewFilterGroup": [
                14
            ],
            "viewId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "ActivateWorkspaceInput": {
            "displayName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateWorkspaceInput": {
            "subdomain": [
                1
            ],
            "customDomain": [
                1
            ],
            "displayName": [
                1
            ],
            "logo": [
                1
            ],
            "inviteHash": [
                1
            ],
            "isPublicInviteLinkEnabled": [
                7
            ],
            "isCampaignClickTrackingEnabled": [
                7
            ],
            "workspaceDiscoverability": [
                72
            ],
            "allowImpersonation": [
                7
            ],
            "isGoogleAuthEnabled": [
                7
            ],
            "isMicrosoftAuthEnabled": [
                7
            ],
            "isPasswordAuthEnabled": [
                7
            ],
            "isGoogleAuthBypassEnabled": [
                7
            ],
            "isMicrosoftAuthBypassEnabled": [
                7
            ],
            "isPasswordAuthBypassEnabled": [
                7
            ],
            "defaultRoleId": [
                2
            ],
            "isTwoFactorAuthenticationEnforced": [
                7
            ],
            "trashRetentionDays": [
                14
            ],
            "eventLogRetentionDays": [
                14
            ],
            "aiChatModelTier": [
                74
            ],
            "aiAgentModelTier": [
                74
            ],
            "isAutoModelSelectionEnabled": [
                7
            ],
            "aiModelIdByTier": [
                8
            ],
            "aiEvaluationModelId": [
                1
            ],
            "aiAdditionalInstructions": [
                1
            ],
            "editableProfileFields": [
                1
            ],
            "isInternalMessagesImportEnabled": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "UpdateWorkspaceAllowedIframeOriginsInput": {
            "operation": [
                1
            ],
            "origin": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateApplicationRegistrationInput": {
            "name": [
                1
            ],
            "universalIdentifier": [
                1
            ],
            "oAuthRedirectUris": [
                1
            ],
            "oAuthScopes": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateApplicationRegistrationInput": {
            "id": [
                1
            ],
            "update": [
                490
            ],
            "__typename": [
                1
            ]
        },
        "UpdateApplicationRegistrationPayload": {
            "name": [
                1
            ],
            "oAuthRedirectUris": [
                1
            ],
            "oAuthScopes": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateApplicationRegistrationVariableInput": {
            "id": [
                1
            ],
            "update": [
                492
            ],
            "__typename": [
                1
            ]
        },
        "UpdateApplicationRegistrationVariablePayload": {
            "value": [
                1
            ],
            "resetValue": [
                7
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GrantApplicationCapabilitiesInput": {
            "applicationId": [
                2
            ],
            "capabilities": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "TriggerInstallApplicationJobInput": {
            "universalIdentifier": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "TriggerUninstallApplicationJobInput": {
            "universalIdentifier": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateApplicationInput": {
            "autoUpgrade": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "CreateOneFieldMetadataInput": {
            "field": [
                498
            ],
            "__typename": [
                1
            ]
        },
        "CreateFieldInput": {
            "type": [
                231
            ],
            "name": [
                1
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "isActive": [
                7
            ],
            "isSystem": [
                7
            ],
            "isUIEditable": [
                7
            ],
            "isUIReadOnly": [
                7
            ],
            "isNullable": [
                7
            ],
            "isUnique": [
                7
            ],
            "isSearchable": [
                7
            ],
            "isAuditLogged": [
                7
            ],
            "defaultValue": [
                8
            ],
            "options": [
                8
            ],
            "settings": [
                8
            ],
            "objectMetadataId": [
                2
            ],
            "isLabelSyncedWithName": [
                7
            ],
            "isRemoteCreation": [
                7
            ],
            "relationCreationPayload": [
                8
            ],
            "morphRelationsCreationPayload": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "UpdateOneFieldMetadataInput": {
            "id": [
                2
            ],
            "update": [
                500
            ],
            "__typename": [
                1
            ]
        },
        "UpdateFieldInput": {
            "universalIdentifier": [
                1
            ],
            "name": [
                1
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "isActive": [
                7
            ],
            "isSystem": [
                7
            ],
            "isUIEditable": [
                7
            ],
            "isUIReadOnly": [
                7
            ],
            "isNullable": [
                7
            ],
            "isUnique": [
                7
            ],
            "isSearchable": [
                7
            ],
            "isAuditLogged": [
                7
            ],
            "defaultValue": [
                8
            ],
            "options": [
                8
            ],
            "settings": [
                8
            ],
            "objectMetadataId": [
                2
            ],
            "isLabelSyncedWithName": [
                7
            ],
            "morphRelationsUpdatePayload": [
                8
            ],
            "translations": [
                452
            ],
            "__typename": [
                1
            ]
        },
        "DeleteOneFieldInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "CreateViewGroupInput": {
            "id": [
                2
            ],
            "isVisible": [
                7
            ],
            "fieldValue": [
                1
            ],
            "position": [
                14
            ],
            "viewId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewGroupInput": {
            "id": [
                2
            ],
            "update": [
                504
            ],
            "__typename": [
                1
            ]
        },
        "UpdateViewGroupInputUpdates": {
            "fieldMetadataId": [
                2
            ],
            "isVisible": [
                7
            ],
            "fieldValue": [
                1
            ],
            "position": [
                14
            ],
            "__typename": [
                1
            ]
        },
        "DeleteViewGroupInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "DestroyViewGroupInput": {
            "id": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "SendMessageCampaignInput": {
            "campaignId": [
                1
            ],
            "scheduledAt": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "CancelMessageCampaignInput": {
            "campaignId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SendMessageCampaignTestInput": {
            "toAddress": [
                1
            ],
            "unsubscribeTopicId": [
                1
            ],
            "subject": [
                1
            ],
            "body": [
                1
            ],
            "fromAddress": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateMessageSuppressionInput": {
            "emailAddress": [
                1
            ],
            "unsubscribeTopicId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "CreateUnsubscribeTopicInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "visibility": [
                315
            ],
            "__typename": [
                1
            ]
        },
        "UpdateUnsubscribeTopicInput": {
            "id": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "visibility": [
                315
            ],
            "__typename": [
                1
            ]
        },
        "UpdateMessageChannelInput": {
            "id": [
                2
            ],
            "update": [
                514
            ],
            "__typename": [
                1
            ]
        },
        "UpdateMessageChannelInputUpdates": {
            "visibility": [
                295
            ],
            "isContactAutoCreationEnabled": [
                7
            ],
            "contactAutoCreationPolicy": [
                297
            ],
            "messageFolderImportPolicy": [
                298
            ],
            "isSyncEnabled": [
                7
            ],
            "excludeNonProfessionalEmails": [
                7
            ],
            "excludeGroupEmails": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "CreateEmailGroupChannelInput": {
            "handle": [
                1
            ],
            "displayName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateEmailGroupChannelInput": {
            "id": [
                2
            ],
            "displayName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateAppMessageChannelInput": {
            "connectedAccountId": [
                2
            ],
            "handle": [
                1
            ],
            "displayName": [
                1
            ],
            "visibility": [
                295
            ],
            "__typename": [
                1
            ]
        },
        "UpdateAppMessageChannelInput": {
            "id": [
                2
            ],
            "displayName": [
                1
            ],
            "visibility": [
                295
            ],
            "isSyncEnabled": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "IngestAppMessagesInput": {
            "messageChannelId": [
                2
            ],
            "messages": [
                520
            ],
            "__typename": [
                1
            ]
        },
        "AppMessageInput": {
            "externalId": [
                1
            ],
            "threadExternalId": [
                1
            ],
            "subject": [
                1
            ],
            "text": [
                1
            ],
            "receivedAt": [
                3
            ],
            "participants": [
                521
            ],
            "__typename": [
                1
            ]
        },
        "AppMessageParticipantInput": {
            "role": [
                522
            ],
            "handle": [
                1
            ],
            "displayName": [
                1
            ],
            "personId": [
                2
            ],
            "workspaceMemberId": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "MessageParticipantRole": {},
        "CreateEmailingDomainInput": {
            "domain": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RunAgentInput": {
            "agentUniversalIdentifier": [
                1
            ],
            "prompt": [
                1
            ],
            "runAsWorkspaceMemberId": [
                2
            ],
            "messages": [
                525
            ],
            "__typename": [
                1
            ]
        },
        "RunAgentMessageInput": {
            "role": [
                526
            ],
            "content": [
                1
            ],
            "attachments": [
                527
            ],
            "__typename": [
                1
            ]
        },
        "RunAgentMessageRole": {},
        "RunAgentMessageAttachmentInput": {
            "fileId": [
                2
            ],
            "filename": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateWebhookInput": {
            "id": [
                2
            ],
            "targetUrl": [
                1
            ],
            "operations": [
                1
            ],
            "description": [
                1
            ],
            "secret": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateWebhookInput": {
            "id": [
                2
            ],
            "update": [
                530
            ],
            "__typename": [
                1
            ]
        },
        "UpdateWebhookInputUpdates": {
            "targetUrl": [
                1
            ],
            "operations": [
                1
            ],
            "description": [
                1
            ],
            "secret": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateMessageFolderInput": {
            "id": [
                2
            ],
            "update": [
                532
            ],
            "__typename": [
                1
            ]
        },
        "UpdateMessageFolderInputUpdates": {
            "isSynced": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "UpdateMessageFoldersInput": {
            "ids": [
                2
            ],
            "update": [
                532
            ],
            "__typename": [
                1
            ]
        },
        "UpdateCalendarChannelInput": {
            "id": [
                2
            ],
            "update": [
                535
            ],
            "__typename": [
                1
            ]
        },
        "UpdateCalendarChannelInputUpdates": {
            "visibility": [
                363
            ],
            "isContactAutoCreationEnabled": [
                7
            ],
            "contactAutoCreationPolicy": [
                364
            ],
            "isSyncEnabled": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "SetAppKeyValueInput": {
            "key": [
                1
            ],
            "value": [
                8
            ],
            "scope": [
                359
            ],
            "__typename": [
                1
            ]
        },
        "EnqueueJobInput": {
            "logicFunctionUniversalIdentifier": [
                1
            ],
            "payload": [
                8
            ],
            "jobId": [
                1
            ],
            "retryLimit": [
                30
            ],
            "delayMs": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "EnqueueJobsInput": {
            "logicFunctionUniversalIdentifier": [
                1
            ],
            "payloads": [
                8
            ],
            "jobs": [
                539
            ],
            "retryLimit": [
                30
            ],
            "delayMs": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "EnqueueJobItemInput": {
            "payload": [
                8
            ],
            "jobId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ReportAppConnectionAuthFailureInput": {
            "id": [
                151
            ],
            "reason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "FileAttachmentInput": {
            "id": [
                2
            ],
            "filename": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SendInboxMessageInput": {
            "workspaceMemberId": [
                2
            ],
            "threadKey": [
                1
            ],
            "idempotencyKey": [
                1
            ],
            "title": [
                1
            ],
            "text": [
                1
            ],
            "toolCall": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "CreateSkillInput": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "label": [
                1
            ],
            "icon": [
                1
            ],
            "description": [
                1
            ],
            "content": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateSkillInput": {
            "id": [
                2
            ],
            "name": [
                1
            ],
            "label": [
                1
            ],
            "icon": [
                1
            ],
            "description": [
                1
            ],
            "content": [
                1
            ],
            "isActive": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "CreateValidationRuleInput": {
            "objectMetadataId": [
                2
            ],
            "errorFieldMetadataId": [
                2
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "expression": [
                1
            ],
            "message": [
                1
            ],
            "isActive": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "UpdateValidationRuleInput": {
            "id": [
                2
            ],
            "update": [
                547
            ],
            "__typename": [
                1
            ]
        },
        "UpdateValidationRuleInputUpdates": {
            "errorFieldMetadataId": [
                2
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "expression": [
                1
            ],
            "message": [
                1
            ],
            "isActive": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "UpdateTimelineActivityTypeInput": {
            "id": [
                2
            ],
            "label": [
                1
            ],
            "icon": [
                1
            ],
            "isActive": [
                7
            ],
            "translations": [
                452
            ],
            "__typename": [
                1
            ]
        },
        "SignUpInNewWorkspaceInput": {
            "displayName": [
                1
            ],
            "subdomain": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateWorkspaceMemberSettingsInput": {
            "workspaceMemberId": [
                2
            ],
            "update": [
                8
            ],
            "__typename": [
                1
            ]
        },
        "CreateCalendarEventInput": {
            "connectedAccountId": [
                1
            ],
            "title": [
                1
            ],
            "description": [
                1
            ],
            "location": [
                1
            ],
            "startsAt": [
                1
            ],
            "endsAt": [
                1
            ],
            "isFullDay": [
                7
            ],
            "timeZone": [
                1
            ],
            "attendees": [
                1
            ],
            "sendInvitations": [
                7
            ],
            "addConferencing": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "SendEmailInput": {
            "connectedAccountId": [
                1
            ],
            "fromHandle": [
                1
            ],
            "to": [
                1
            ],
            "cc": [
                1
            ],
            "bcc": [
                1
            ],
            "subject": [
                1
            ],
            "body": [
                1
            ],
            "inReplyTo": [
                1
            ],
            "draftMessageId": [
                1
            ],
            "files": [
                553
            ],
            "__typename": [
                1
            ]
        },
        "SendEmailAttachmentInput": {
            "id": [
                1
            ],
            "name": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EmailAccountConnectionParameters": {
            "name": [
                1
            ],
            "IMAP": [
                555
            ],
            "SMTP": [
                555
            ],
            "CALDAV": [
                555
            ],
            "__typename": [
                1
            ]
        },
        "ConnectionParametersInput": {
            "host": [
                1
            ],
            "port": [
                14
            ],
            "username": [
                1
            ],
            "password": [
                1
            ],
            "connectionSecurity": [
                172
            ],
            "__typename": [
                1
            ]
        },
        "UpdateLabPublicFeatureFlagInput": {
            "publicFeatureFlag": [
                1
            ],
            "value": [
                7
            ],
            "__typename": [
                1
            ]
        },
        "ApplicationFileUploadRequestInput": {
            "fileFolder": [
                283
            ],
            "filePath": [
                1
            ],
            "size": [
                30
            ],
            "__typename": [
                1
            ]
        },
        "Subscription": {
            "onEventSubscription": [
                163,
                {
                    "eventStreamId": [
                        1,
                        "String!"
                    ]
                }
            ],
            "logicFunctionLogs": [
                250,
                {
                    "input": [
                        559,
                        "LogicFunctionLogsInput!"
                    ]
                }
            ],
            "onAgentChatEvent": [
                346,
                {
                    "threadId": [
                        2,
                        "UUID!"
                    ]
                }
            ],
            "exportRecords": [
                351,
                {
                    "input": [
                        560,
                        "CreateRecordExportInput!"
                    ]
                }
            ],
            "__typename": [
                1
            ]
        },
        "LogicFunctionLogsInput": {
            "applicationId": [
                2
            ],
            "applicationUniversalIdentifier": [
                2
            ],
            "name": [
                1
            ],
            "id": [
                2
            ],
            "universalIdentifier": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "CreateRecordExportInput": {
            "objectMetadataId": [
                2
            ],
            "fieldMetadataIds": [
                2
            ],
            "filter": [
                8
            ],
            "orderBy": [
                8
            ],
            "__typename": [
                1
            ]
        }
    }
}