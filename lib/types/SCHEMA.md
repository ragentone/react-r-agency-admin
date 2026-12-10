# GraphQL Schema – Struktur

> Automatisch generiert von `vite/graphql` (graphqlTypesPlugin) aus `generated/schema.graphql`.
> Nicht von Hand bearbeiten – die Datei wird bei jeder Schema-Änderung neu geschrieben.

**Legende:** `$arg` = Argument · `‹IName›` = generiertes TS-Interface · `!` = Pflichtfeld · `[T]` = Liste · `↻` = rekursiver Typ · `…` = Tiefe erreicht (`tree.depth` = 3)

| Bereich               | Anzahl |
| --------------------- | -----: |
| [Query](#query)       |    227 |
| [Mutation](#mutation) |    332 |
| Object-Types          |    614 |
| Interfaces            |      0 |
| Unions                |      0 |
| [Inputs](#inputs)     |     21 |
| Enums                 |      5 |
| Scalars               |     10 |

## Query

```text
Query  ‹IQuery›
├── accountSelfLoad: accountSelfLoad  ‹IAccountSelfLoad›
│   └── account: userAccount  ‹IUserAccount›
│       ├── age: Int
│       ├── alias: String!
│       ├── avatarUrl: String
│       ├── birthday: String
│       ├── description: userDescription  ‹IUserDescription›
│       │   └── html: String
│       ├── details: userDetails  ‹IUserDetails›
│       │   ├── firstname: String
│       │   └── lastname: String
│       ├── email: String!
│       ├── gender: String
│       ├── id: String!
│       ├── lastLogin: DateTime
│       ├── settings: userSettings  ‹IUserSettings›
│       │   ├── public: Boolean
│       │   ├── searchable: Boolean
│       │   ├── showEmail: Boolean
│       │   ├── showFullName: Boolean
│       │   ├── showLastSeen: Boolean
│       │   └── showReadReceipts: Boolean
│       ├── superUser: Boolean
│       └── userType: String!
├── adminAdminList: adminAdminListReturn  ‹IAdminAdminListReturn›
│   ├── $limit: Int
│   ├── $offset: Int
│   ├── $term: String
│   ├── success: Boolean
│   ├── total: Int
│   └── users: JSON
├── adminBrandGet: adminBrandGetReturn  ‹IAdminBrandGetReturn›
│   ├── $key: String!
│   ├── brand: JSON
│   ├── error: String
│   ├── field: String
│   ├── instances: JSON
│   └── success: Boolean
├── adminBrandInstances: adminBrandInstancesReturn  ‹IAdminBrandInstancesReturn›
│   ├── brand: JSON
│   ├── error: String
│   ├── field: String
│   ├── instances: JSON
│   └── success: Boolean
├── adminCronList: adminCronListReturn  ‹IAdminCronListReturn›
│   ├── error: String
│   ├── list: JSON
│   └── success: Boolean
├── adminCronRuns: adminCronRunsReturn  ‹IAdminCronRunsReturn›
│   ├── $name: String
│   ├── error: String
│   ├── list: JSON
│   └── success: Boolean
├── adminDbUsageEntities: adminDbUsageEntitiesReturn  ‹IAdminDbUsageEntitiesReturn›
│   ├── entities: JSON
│   ├── error: String
│   ├── report: JSON
│   └── success: Boolean
├── adminDbUsageReport: adminDbUsageReportReturn  ‹IAdminDbUsageReportReturn›
│   ├── error: String
│   ├── report: JSON
│   └── success: Boolean
├── adminDocumentTemplateCheckJsx: adminDocumentTemplateCheckJsxReturn  ‹IAdminDocumentTemplateCheckJsxReturn›
│   ├── $jsx: String!
│   ├── $key: String!
│   ├── error: String
│   ├── errors: JSON
│   └── success: Boolean
├── adminDocumentTemplateGet: adminDocumentTemplateGetReturn  ‹IAdminDocumentTemplateGetReturn›
│   ├── $key: String!
│   ├── error: String
│   ├── success: Boolean
│   └── template: JSON
├── adminDocumentTemplateList: adminDocumentTemplateListReturn  ‹IAdminDocumentTemplateListReturn›
│   ├── error: String
│   ├── success: Boolean
│   └── templates: JSON
├── adminDocumentTemplatePreview: adminDocumentTemplatePreviewReturn  ‹IAdminDocumentTemplatePreviewReturn›
│   ├── $jsx: String!
│   ├── $key: String!
│   ├── $locale: String
│   ├── $settings: JSON
│   ├── error: String
│   ├── errors: JSON
│   ├── pdfBase64: String
│   └── success: Boolean
├── adminFlowAdmins: adminFlowAdminsReturn  ‹IAdminFlowAdminsReturn›
│   ├── $ids: String
│   ├── $page: Int
│   ├── $pageSize: Int
│   ├── $search: String
│   ├── admins: JSON
│   ├── error: String
│   ├── field: String
│   ├── success: Boolean
│   └── total: Int
├── adminFlowGet: adminFlowGetReturn  ‹IAdminFlowGetReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── flow: JSON
│   └── success: Boolean
├── adminFlowList: adminFlowListReturn  ‹IAdminFlowListReturn›
│   ├── $page: Int
│   ├── $pageSize: Int
│   ├── error: String
│   ├── field: String
│   ├── flows: JSON
│   ├── success: Boolean
│   └── total: Int
├── adminFlowLogs: adminFlowLogsReturn  ‹IAdminFlowLogsReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── logs: JSON
│   └── success: Boolean
├── adminFlowTriggers: adminFlowTriggersReturn  ‹IAdminFlowTriggersReturn›
│   ├── error: String
│   ├── field: String
│   ├── success: Boolean
│   └── triggers: JSON
├── adminLegalPageList: adminLegalPageListReturn  ‹IAdminLegalPageListReturn›
│   ├── error: String
│   ├── field: String
│   ├── pages: JSON
│   └── success: Boolean
├── adminLocaleList: adminLocaleListReturn  ‹IAdminLocaleListReturn›
│   ├── error: String
│   ├── field: String
│   ├── locales: JSON
│   └── success: Boolean
├── adminMailSettingsGet: adminMailSettingsGetReturn  ‹IAdminMailSettingsGetReturn›
│   ├── error: String
│   ├── field: String
│   ├── settings: JSON
│   └── success: Boolean
├── adminMailSettingsSmtpCheck: adminMailSettingsSmtpCheckReturn  ‹IAdminMailSettingsSmtpCheckReturn›
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminMailTemplateCheckJsx: adminMailTemplateCheckJsxReturn  ‹IAdminMailTemplateCheckJsxReturn›
│   ├── $jsx: String!
│   ├── $key: String!
│   ├── error: String
│   ├── errors: JSON
│   ├── field: String
│   └── success: Boolean
├── adminMailTemplateGet: adminMailTemplateGetReturn  ‹IAdminMailTemplateGetReturn›
│   ├── $key: String!
│   ├── error: String
│   ├── field: String
│   ├── mail: JSON
│   └── success: Boolean
├── adminMailTemplateList: adminMailTemplateListReturn  ‹IAdminMailTemplateListReturn›
│   ├── error: String
│   ├── field: String
│   ├── mails: JSON
│   └── success: Boolean
├── adminMailTemplatePreviewJsx: adminMailTemplatePreviewJsxReturn  ‹IAdminMailTemplatePreviewJsxReturn›
│   ├── $jsx: String!
│   ├── $key: String!
│   ├── $locale: String
│   ├── error: String
│   ├── errors: JSON
│   ├── field: String
│   ├── preview: JSON
│   └── success: Boolean
├── adminMinecraftBackups: adminMinecraftBackupsReturn  ‹IAdminMinecraftBackupsReturn›
│   ├── $serverId: String!
│   ├── backups: JSON
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftBackupSettings: adminMinecraftBackupSettingsReturn  ‹IAdminMinecraftBackupSettingsReturn›
│   ├── error: String
│   ├── settings: JSON
│   └── success: Boolean
├── adminMinecraftBdsStatus: adminMinecraftBdsStatusReturn  ‹IAdminMinecraftBdsStatusReturn›
│   ├── error: String
│   ├── status: JSON
│   └── success: Boolean
├── adminMinecraftConsoleHistory: adminMinecraftConsoleHistoryReturn  ‹IAdminMinecraftConsoleHistoryReturn›
│   ├── $after: Int
│   ├── $serverId: String!
│   ├── error: String
│   ├── last: Int
│   ├── lines: JSON
│   └── success: Boolean
├── adminMinecraftGameruleList: adminMinecraftGameruleListReturn  ‹IAdminMinecraftGameruleListReturn›
│   ├── $serverId: String!
│   ├── error: String
│   ├── rules: JSON
│   └── success: Boolean
├── adminMinecraftPasses: adminMinecraftPassesReturn  ‹IAdminMinecraftPassesReturn›
│   ├── error: String
│   ├── passes: JSON
│   └── success: Boolean
├── adminMinecraftPlayers: adminMinecraftPlayersReturn  ‹IAdminMinecraftPlayersReturn›
│   ├── error: String
│   ├── players: JSON
│   └── success: Boolean
├── adminMinecraftQuestList: adminMinecraftQuestListReturn  ‹IAdminMinecraftQuestListReturn›
│   ├── $serverId: String!
│   ├── error: String
│   ├── items: JSON
│   ├── quests: JSON
│   └── success: Boolean
├── adminMinecraftQuestProgress: adminMinecraftQuestProgressReturn  ‹IAdminMinecraftQuestProgressReturn›
│   ├── $id: String!
│   ├── error: String
│   ├── progress: JSON
│   └── success: Boolean
├── adminMinecraftServers: adminMinecraftServersReturn  ‹IAdminMinecraftServersReturn›
│   ├── error: String
│   ├── servers: JSON
│   └── success: Boolean
├── adminMinecraftStatus: adminMinecraftStatusReturn  ‹IAdminMinecraftStatusReturn›
│   ├── $serverId: String!
│   ├── error: String
│   ├── status: JSON
│   └── success: Boolean
├── adminMinecraftWorldGet: adminMinecraftWorldGetReturn  ‹IAdminMinecraftWorldGetReturn›
│   ├── $serverId: String!
│   ├── error: String
│   ├── settings: JSON
│   └── success: Boolean
├── adminMonitorAlerts: adminMonitorAlertsReturn  ‹IAdminMonitorAlertsReturn›
│   ├── alerts: JSON
│   ├── error: String
│   └── success: Boolean
├── adminMonitorApp: adminMonitorAppReturn  ‹IAdminMonitorAppReturn›
│   ├── app: JSON
│   ├── error: String
│   └── success: Boolean
├── adminMonitorHistory: adminMonitorHistoryReturn  ‹IAdminMonitorHistoryReturn›
│   ├── $hours: Int
│   ├── error: String
│   ├── history: JSON
│   └── success: Boolean
├── adminMonitorSnapshot: adminMonitorSnapshotReturn  ‹IAdminMonitorSnapshotReturn›
│   ├── $minutes: Int
│   ├── error: String
│   ├── snapshot: JSON
│   └── success: Boolean
├── adminPageGet: adminPageGetReturn  ‹IAdminPageGetReturn›
│   ├── $id: ID!
│   ├── page: JSON
│   └── success: Boolean
├── adminPageList: adminPageListReturn  ‹IAdminPageListReturn›
│   ├── pages: JSON
│   └── success: Boolean
├── adminPluginConfigGet: adminPluginConfigGetReturn  ‹IAdminPluginConfigGetReturn›
│   ├── $pluginId: String!
│   ├── error: String
│   ├── errors: JSON
│   ├── fields: JSON
│   ├── success: Boolean
│   └── values: JSON
├── adminPluginDownload: adminPluginDownloadReturn  ‹IAdminPluginDownloadReturn›
│   ├── $pluginId: String!
│   ├── data: String
│   ├── error: String
│   ├── errors: JSON
│   ├── filename: String
│   └── success: Boolean
├── adminPluginFileRead: adminPluginFileReadReturn  ‹IAdminPluginFileReadReturn›
│   ├── $path: String!
│   ├── $pluginId: String!
│   ├── content: String
│   ├── error: String
│   ├── errors: JSON
│   ├── path: String
│   └── success: Boolean
├── adminPluginFiles: adminPluginFilesReturn  ‹IAdminPluginFilesReturn›
│   ├── $pluginId: String!
│   ├── error: String
│   ├── errors: JSON
│   ├── files: JSON
│   └── success: Boolean
├── adminPluginList: adminPluginListReturn  ‹IAdminPluginListReturn›
│   ├── $search: String
│   ├── error: String
│   ├── errors: JSON
│   ├── plugins: JSON
│   └── success: Boolean
├── adminPluginReleases: adminPluginReleasesReturn  ‹IAdminPluginReleasesReturn›
│   ├── $pluginId: String!
│   ├── current: String
│   ├── error: String
│   ├── errors: JSON
│   ├── releases: JSON
│   └── success: Boolean
├── adminPluginTables: adminPluginTablesReturn  ‹IAdminPluginTablesReturn›
│   ├── $pluginId: String!
│   ├── error: String
│   ├── errors: JSON
│   ├── success: Boolean
│   └── tables: JSON
├── adminPluginUnknown: adminPluginUnknownReturn  ‹IAdminPluginUnknownReturn›
│   ├── error: String
│   ├── errors: JSON
│   ├── plugins: JSON
│   └── success: Boolean
├── adminRoleList: adminRoleListReturn  ‹IAdminRoleListReturn›
│   ├── definitions: JSON
│   ├── groups: JSON
│   ├── roles: JSON
│   └── success: Boolean
├── adminSeoOverview: adminSeoOverviewReturn  ‹IAdminSeoOverviewReturn›
│   ├── error: String
│   ├── field: String
│   ├── routes: JSON
│   ├── settings: JSON
│   ├── sitemap: JSON
│   └── success: Boolean
├── adminShopCategoryList: adminShopCategoryListReturn  ‹IAdminShopCategoryListReturn›
│   ├── categories: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopChannelList: adminShopChannelListReturn  ‹IAdminShopChannelListReturn›
│   ├── channels: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopCheckoutList: adminShopCheckoutListReturn  ‹IAdminShopCheckoutListReturn›
│   ├── error: String
│   ├── field: String
│   ├── payments: JSON
│   ├── shippings: JSON
│   └── success: Boolean
├── adminShopCustomerGet: adminShopCustomerGetReturn  ‹IAdminShopCustomerGetReturn›
│   ├── $id: ID!
│   ├── customer: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopCustomerList: adminShopCustomerListReturn  ‹IAdminShopCustomerListReturn›
│   ├── $page: Int
│   ├── $pageSize: Int
│   ├── $search: String
│   ├── customers: JSON
│   ├── error: String
│   ├── field: String
│   ├── success: Boolean
│   └── total: Int
├── adminShopDashboardGet: adminShopDashboardGetReturn  ‹IAdminShopDashboardGetReturn›
│   ├── $values: JSON
│   ├── error: String
│   ├── field: String
│   ├── schedule: JSON
│   ├── success: Boolean
│   └── tasks: JSON
├── adminShopFieldList: adminShopFieldListReturn  ‹IAdminShopFieldListReturn›
│   ├── error: String
│   ├── field: String
│   ├── sets: JSON
│   └── success: Boolean
├── adminShopItemGet: adminShopItemGetReturn  ‹IAdminShopItemGetReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── item: JSON
│   └── success: Boolean
├── adminShopItemList: adminShopItemListReturn  ‹IAdminShopItemListReturn›
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── items: JSON
│   ├── success: Boolean
│   └── total: Int
├── adminShopItemVariantList: adminShopItemVariantListReturn  ‹IAdminShopItemVariantListReturn›
│   ├── $itemId: ID!
│   ├── error: String
│   ├── optionIds: JSON
│   ├── success: Boolean
│   └── variants: JSON
├── adminShopLayoutGet: adminShopLayoutGetReturn  ‹IAdminShopLayoutGetReturn›
│   ├── $category: ID
│   ├── error: String
│   ├── field: String
│   ├── layout: JSON
│   └── success: Boolean
├── adminShopLibraryList: adminShopLibraryListReturn  ‹IAdminShopLibraryListReturn›
│   ├── $anyFolder: Boolean
│   ├── $folderId: ID
│   ├── $kind: String
│   ├── $search: String
│   ├── error: String
│   ├── field: String
│   ├── folder: JSON
│   ├── folders: JSON
│   ├── item: JSON
│   ├── items: JSON
│   └── success: Boolean
├── adminShopOfferGet: adminShopOfferGetReturn  ‹IAdminShopOfferGetReturn›
│   ├── $requestId: ID!
│   ├── error: String
│   ├── field: String
│   ├── offer: JSON
│   └── success: Boolean
├── adminShopOfferOrders: adminShopOfferOrdersReturn  ‹IAdminShopOfferOrdersReturn›
│   ├── $page: Int
│   ├── $pageSize: Int
│   ├── $payment: String
│   ├── $search: String
│   ├── $sortBy: String
│   ├── $sortDir: String
│   ├── $status: String
│   ├── error: String
│   ├── field: String
│   ├── orders: JSON
│   ├── success: Boolean
│   └── total: Int
├── adminShopOverview: adminShopOverviewReturn  ‹IAdminShopOverviewReturn›
│   ├── error: String
│   ├── field: String
│   ├── numberRanges: JSON
│   ├── settings: JSON
│   ├── success: Boolean
│   └── taxRates: JSON
├── adminShopPageList: adminShopPageListReturn  ‹IAdminShopPageListReturn›
│   ├── error: String
│   ├── field: String
│   ├── indexing: Boolean
│   ├── pages: JSON
│   └── success: Boolean
├── adminShopReferenceList: adminShopReferenceListReturn  ‹IAdminShopReferenceListReturn›
│   ├── error: String
│   ├── field: String
│   ├── references: JSON
│   └── success: Boolean
├── adminShopRequestFileLink: adminShopRequestFileLinkReturn  ‹IAdminShopRequestFileLinkReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── success: Boolean
│   └── token: String
├── adminShopRequestGet: adminShopRequestGetReturn  ‹IAdminShopRequestGetReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── request: JSON
│   └── success: Boolean
├── adminShopRequestList: adminShopRequestListReturn  ‹IAdminShopRequestListReturn›
│   ├── $page: Int
│   ├── $pageSize: Int
│   ├── $search: String
│   ├── $status: String
│   ├── error: String
│   ├── field: String
│   ├── requests: JSON
│   ├── success: Boolean
│   └── total: Int
├── adminShopRequestNotifyGet: adminShopRequestNotifyGetReturn  ‹IAdminShopRequestNotifyGetReturn›
│   ├── error: String
│   ├── field: String
│   ├── notify: JSON
│   └── success: Boolean
├── adminShopSaleInvoice: adminShopSaleInvoiceReturn  ‹IAdminShopSaleInvoiceReturn›
│   ├── $id: String!
│   ├── error: String
│   ├── field: String
│   ├── invoice: JSON
│   └── success: Boolean
├── adminShopSaleList: adminShopSaleListReturn  ‹IAdminShopSaleListReturn›
│   ├── $delivery: String
│   ├── $page: Int
│   ├── $pageSize: Int
│   ├── $payment: String
│   ├── $search: String
│   ├── $sortBy: String
│   ├── $sortDir: String
│   ├── $status: String
│   ├── error: String
│   ├── field: String
│   ├── sales: JSON
│   ├── success: Boolean
│   └── total: Int
├── adminShopSearchFind: adminShopSearchFindReturn  ‹IAdminShopSearchFindReturn›
│   ├── $values: JSON!
│   ├── categories: JSON
│   ├── error: String
│   ├── field: String
│   ├── items: JSON
│   └── success: Boolean
├── adminShopVariantGroupList: adminShopVariantGroupListReturn  ‹IAdminShopVariantGroupListReturn›
│   ├── error: String
│   ├── groups: JSON
│   └── success: Boolean
├── adminStatsLive: adminStatsLiveReturn  ‹IAdminStatsLiveReturn›
│   ├── error: String
│   ├── field: String
│   ├── live: JSON
│   └── success: Boolean
├── adminStatsNewUsers: adminStatsNewUsersReturn  ‹IAdminStatsNewUsersReturn›
│   ├── $range: Int
│   ├── error: String
│   ├── field: String
│   ├── newUsers: JSON
│   └── success: Boolean
├── adminStatsOverview: adminStatsOverviewReturn  ‹IAdminStatsOverviewReturn›
│   ├── $range: Int
│   ├── error: String
│   ├── field: String
│   ├── stats: JSON
│   └── success: Boolean
├── adminStatsSecurity: adminStatsSecurityReturn  ‹IAdminStatsSecurityReturn›
│   ├── $range: Int
│   ├── error: String
│   ├── field: String
│   ├── security: JSON
│   └── success: Boolean
├── adminSystemBuildLog: adminSystemBuildLogReturn  ‹IAdminSystemBuildLogReturn›
│   ├── $app: String
│   ├── $id: String
│   ├── $offset: Int
│   ├── error: String
│   ├── field: String
│   ├── id: String
│   ├── offset: Int
│   ├── reset: Boolean
│   ├── running: Boolean
│   ├── success: Boolean
│   └── text: String
├── adminSystemDeploys: adminSystemDeploysReturn  ‹IAdminSystemDeploysReturn›
│   ├── $limit: Int
│   ├── error: String
│   ├── field: String
│   ├── history: JSON
│   └── success: Boolean
├── adminSystemDocsList: adminSystemDocsListReturn  ‹IAdminSystemDocsListReturn›
│   ├── docs: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminSystemStorage: adminSystemStorageReturn  ‹IAdminSystemStorageReturn›
│   ├── $refresh: Boolean
│   ├── error: String
│   ├── field: String
│   ├── storage: JSON
│   └── success: Boolean
├── adminTextBlockCacheGet: adminTextBlockCacheGetReturn  ‹IAdminTextBlockCacheGetReturn›
│   ├── enabled: Boolean
│   └── success: Boolean
├── adminTextBlockList: adminTextBlockListReturn  ‹IAdminTextBlockListReturn›
│   ├── blocks: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminUserGet: adminUserGetReturn  ‹IAdminUserGetReturn›
│   ├── $userId: ID!
│   ├── success: Boolean
│   └── user: JSON
├── adminUserSearch: adminUserSearchReturn  ‹IAdminUserSearchReturn›
│   ├── $limit: Int
│   ├── $offset: Int
│   ├── $term: String
│   ├── success: Boolean
│   ├── total: Int
│   └── users: JSON
├── authAdminBanInfo: authAdminBanInfoReturn  ‹IAuthAdminBanInfoReturn›
│   ├── $userId: ID!
│   ├── ban: JSON
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authAliasCheck: authAliasCheckReturn  ‹IAuthAliasCheckReturn›
│   ├── $alias: String!
│   ├── available: Boolean
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   ├── success: Boolean
│   └── suggestions: JSON
├── authCheck: authCheck  ‹IAuthCheck›
│   └── authorized: Boolean
├── authIdentify: authIdentifyReturn  ‹IAuthIdentifyReturn›
│   ├── $identifier: String!
│   ├── email: String
│   ├── error: String
│   ├── exists: Boolean
│   ├── field: String
│   ├── methods: JSON
│   ├── retryAfter: Int
│   └── success: Boolean
├── authInvite: authInviteReturn  ‹IAuthInviteReturn›
│   ├── error: String
│   ├── expiresAt: String
│   ├── field: String
│   ├── retryAfter: Int
│   ├── success: Boolean
│   ├── token: String
│   └── uses: Int
├── authInviteInfo: authInviteInfoReturn  ‹IAuthInviteInfoReturn›
│   ├── $token: String!
│   ├── alias: String
│   ├── avatarUrl: String
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authSecurity: authSecurityReturn  ‹IAuthSecurityReturn›
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   ├── security: JSON
│   └── success: Boolean
├── authSessions: authSessionsReturn  ‹IAuthSessionsReturn›
│   ├── count: Int
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   ├── sessions: JSON
│   └── success: Boolean
├── brandGet: brandGetReturn  ‹IBrandGetReturn›
│   ├── brand: JSON
│   ├── error: String
│   └── success: Boolean
├── chatList: chatListReturn  ‹IChatListReturn›
│   ├── list: JSON
│   └── success: Boolean
├── chatMessages: chatMessagesReturn  ‹IChatMessagesReturn›
│   ├── $before: String
│   ├── $peerId: ID!
│   ├── expiresAt: String
│   ├── hasMore: Boolean
│   ├── messages: JSON
│   ├── peer: JSON
│   ├── peerReadAt: String
│   └── success: Boolean
├── clientReadData: clientReadDataReturn  ‹IClientReadDataReturn›
│   ├── $dataKey: String!
│   ├── data: JSON
│   └── success: Boolean
├── clientStatus: clientStatusReturn  ‹IClientStatusReturn›
│   ├── $deviceId: String!
│   ├── clientId: String
│   ├── internal: Boolean
│   ├── online: Boolean
│   ├── rejected: Boolean
│   ├── success: Boolean
│   └── userMeta: clientUserMata  ‹IClientUserMata›
│       ├── alias: String
│       ├── avatarUrl: String
│       └── id: String
├── clientWriteData: clientWriteDataReturn  ‹IClientWriteDataReturn›
│   ├── $data: JSON!
│   ├── $dataKey: String!
│   └── success: Boolean
├── configAppAuth: configAppAuthReturn  ‹IConfigAppAuthReturn›
│   ├── allowLoginWithGoogle: Boolean
│   ├── allowRegister: Boolean
│   └── success: Boolean
├── configRegistrationRoles: configRegistrationRolesReturn  ‹IConfigRegistrationRolesReturn›
│   ├── roles: JSON
│   └── success: Boolean
├── currencyGet: currencyGetReturn  ‹ICurrencyGetReturn›
│   ├── $params: currencyParams!  ‹ICurrencyParams›
│   │   ├── amount: Float
│   │   ├── base: String!
│   │   └── symbols: String
│   ├── amount: String
│   ├── base: String
│   ├── date: DateTime
│   └── rates: JSON
├── DbResourceRead: dbResourceReadResult  ‹IDbResourceReadResult›
│   ├── $alias: String!
│   ├── $filters: JSON
│   ├── $order: JSON
│   ├── $pagination: dbPagination  ‹IDbPagination›
│   │   ├── limit: Int!
│   │   └── offset: Int!
│   ├── count: Int
│   ├── records: JSON
│   ├── requestId: String
│   ├── success: Boolean
│   └── total: Int
├── debugReportList: debugReportListReturn  ‹IDebugReportListReturn›
│   ├── $orderBy: String
│   ├── $orderDir: String
│   ├── $page: Int
│   ├── $pageSize: Int
│   ├── error: String
│   ├── items: JSON
│   ├── page: Int
│   ├── pageSize: Int
│   ├── success: Boolean
│   └── total: Int
├── developerTestSource: developerTestSourceReturn  ‹IDeveloperTestSourceReturn›
│   ├── news: JSON
│   └── success: Boolean
├── getLocationByCoords: getLocationByCoords  ‹IGetLocationByCoords›
│   ├── $lat: String!
│   ├── $lon: String!
│   └── address: getLocationByCoordsAddress  ‹IGetLocationByCoordsAddress›
│       ├── city: String
│       ├── code: String
│       ├── country: String
│       ├── number: String
│       ├── postcode: String
│       ├── state: String
│       └── street: String
├── getLocationByIp: getLocationByIp  ‹IGetLocationByIp›
│   ├── $ip: String!
│   ├── city: String
│   ├── country: String
│   ├── country_code: String
│   ├── ip: String
│   ├── network: String
│   ├── region: String
│   ├── region_code: String
│   └── version: String
├── holidays: holidays  ‹IHolidays›
│   ├── $country: String!
│   ├── $year: Int!
│   └── items: [holidaysItems]  ‹IHolidaysItems›
│       ├── counties: JSON
│       ├── countryCode: String
│       ├── date: String
│       ├── localName: String
│       ├── name: String
│       └── types: JSON
├── legalPageGet: legalPageGetReturn  ‹ILegalPageGetReturn›
│   ├── $slug: String!
│   ├── page: JSON
│   └── success: Boolean
├── legalPageList: legalPageListReturn  ‹ILegalPageListReturn›
│   ├── pages: JSON
│   └── success: Boolean
├── loadNews: loadNews  ‹ILoadNews›
│   ├── articles: [loadNewsArticles]  ‹ILoadNewsArticles›
│   │   ├── breakingNews: Boolean
│   │   ├── date: DateTime
│   │   ├── detailsweb: String
│   │   ├── firstSentence: String
│   │   ├── streams: loadNewsArticlesStreams  ‹ILoadNewsArticlesStreams›
│   │   │   └── h264m: String
│   │   ├── tags: [loadNewsArticlesTags]  ‹ILoadNewsArticlesTags›
│   │   │   └── tag: String
│   │   ├── teaserImage: loadNewsArticlesTeaserImage  ‹ILoadNewsArticlesTeaserImage›
│   │   │   └── imageVariants: JSON
│   │   ├── title: String
│   │   ├── topline: String
│   │   └── type: String
│   ├── nextPage: String
│   └── type: String
├── localePackResolverPack: localePackResolverPackReturn  ‹ILocalePackResolverPackReturn›
│   ├── $lang: String!
│   ├── code: String
│   ├── ns: JSON
│   └── version: String
├── localeResolverLocales: localeResolverLocalesReturn  ‹ILocaleResolverLocalesReturn›
│   ├── base: String
│   └── locales: JSON
├── locationReverse: locationReverseReturn  ‹ILocationReverseReturn›
│   ├── $lat: String!
│   ├── $lon: String!
│   ├── $save: Boolean
│   ├── address: String
│   ├── geometry: JSON
│   ├── properties: JSON
│   ├── success: Boolean
│   └── type: String
├── mailerSend: mailerSendReturn  ‹IMailerSendReturn›
│   ├── $context: JSON
│   ├── $subject: String
│   ├── $template: String!
│   ├── $to: String!
│   └── success: Boolean
├── menuOpen: menuOpenReturn  ‹IMenuOpenReturn›
│   └── entries: JSON
├── musicArtist: musicArtistReturn  ‹IMusicArtistReturn›
│   ├── $cursor: String
│   ├── $id: ID!
│   ├── artist: JSON
│   ├── error: String
│   ├── field: String
│   ├── nextCursor: String
│   ├── success: Boolean
│   └── tracks: JSON
├── musicArtistList: musicArtistListReturn  ‹IMusicArtistListReturn›
│   ├── $cursor: String
│   ├── artists: JSON
│   ├── error: String
│   ├── field: String
│   ├── nextCursor: String
│   └── success: Boolean
├── musicPlaylistList: musicPlaylistListReturn  ‹IMusicPlaylistListReturn›
│   ├── error: String
│   ├── field: String
│   ├── playlists: JSON
│   └── success: Boolean
├── musicPlaylistLoad: musicPlaylistLoadReturn  ‹IMusicPlaylistLoadReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── playlist: JSON
│   ├── success: Boolean
│   └── tracks: JSON
├── musicTrackClip: musicTrackClipReturn  ‹IMusicTrackClipReturn›
│   ├── $id: ID!
│   ├── $length: Int
│   ├── duration: Int
│   ├── error: String
│   ├── field: String
│   ├── fine: JSON
│   ├── peaks: JSON
│   ├── start: Int
│   └── success: Boolean
├── musicTrackList: musicTrackListReturn  ‹IMusicTrackListReturn›
│   ├── $cursor: String
│   ├── $genre: String
│   ├── $scope: String
│   ├── $sort: String
│   ├── canCreate: Boolean
│   ├── error: String
│   ├── field: String
│   ├── genres: JSON
│   ├── nextCursor: String
│   ├── success: Boolean
│   └── tracks: JSON
├── musicTrackLoad: musicTrackLoadReturn  ‹IMusicTrackLoadReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── progress: Int
│   ├── status: String
│   ├── success: Boolean
│   └── track: JSON
├── musicTrackReactions: musicTrackReactionsReturn  ‹IMusicTrackReactionsReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── reactions: JSON
│   └── success: Boolean
├── musicTrackSearch: musicTrackSearchReturn  ‹IMusicTrackSearchReturn›
│   ├── $artistId: String
│   ├── $scope: String
│   ├── $term: String!
│   ├── artists: JSON
│   ├── error: String
│   ├── field: String
│   ├── success: Boolean
│   └── tracks: JSON
├── musicTrackStats: musicTrackStatsReturn  ‹IMusicTrackStatsReturn›
│   ├── $days: Int
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── stats: JSON
│   └── success: Boolean
├── myEventsCalendarList: myEventsCalendarListReturn  ‹IMyEventsCalendarListReturn›
│   ├── calendars: JSON
│   ├── error: String
│   ├── field: String
│   ├── invitations: JSON
│   └── success: Boolean
├── myEventsCalendarLoad: myEventsCalendarLoadReturn  ‹IMyEventsCalendarLoadReturn›
│   ├── $id: ID!
│   ├── calendar: JSON
│   ├── error: String
│   ├── field: String
│   ├── members: JSON
│   └── success: Boolean
├── myEventsChecklistLoad: myEventsChecklistLoadReturn  ‹IMyEventsChecklistLoadReturn›
│   ├── $eventId: ID!
│   ├── $occurrenceStart: String
│   ├── checklist: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsDutyLoad: myEventsDutyLoadReturn  ‹IMyEventsDutyLoadReturn›
│   ├── $eventId: ID!
│   ├── $occurrenceStart: String
│   ├── duty: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsEventHistory: myEventsEventHistoryReturn  ‹IMyEventsEventHistoryReturn›
│   ├── $id: ID!
│   ├── entries: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsEventList: myEventsEventListReturn  ‹IMyEventsEventListReturn›
│   ├── $options: JSON!
│   ├── error: String
│   ├── events: JSON
│   ├── field: String
│   ├── success: Boolean
│   └── truncated: Boolean
├── myEventsEventLoad: myEventsEventLoadReturn  ‹IMyEventsEventLoadReturn›
│   ├── $id: ID!
│   ├── $occurrenceStart: String
│   ├── error: String
│   ├── event: JSON
│   ├── field: String
│   └── success: Boolean
├── myEventsEventTrash: myEventsEventTrashReturn  ‹IMyEventsEventTrashReturn›
│   ├── error: String
│   ├── events: JSON
│   ├── field: String
│   └── success: Boolean
├── myEventsShareList: myEventsShareListReturn  ‹IMyEventsShareListReturn›
│   ├── $eventId: ID!
│   ├── error: String
│   ├── field: String
│   ├── shares: JSON
│   └── success: Boolean
├── myEventsSharePublicGet: myEventsSharePublicGetReturn  ‹IMyEventsSharePublicGetReturn›
│   ├── $token: String!
│   ├── error: String
│   ├── event: JSON
│   ├── field: String
│   └── success: Boolean
├── resumeList: resumeListReturn  ‹IResumeListReturn›
│   ├── list: JSON
│   └── success: Boolean
├── resumeLoad: resumeLoadReturn  ‹IResumeLoadReturn›
│   ├── $resumeId: String!
│   ├── data: JSON
│   ├── params: JSON
│   └── success: Boolean
├── search: search  ‹ISearch›
│   ├── $active: JSON!
│   ├── $options: searchOptions!  ‹ISearchOptions›
│   │   ├── limit: Int!
│   │   └── page: Int!
│   ├── $searchTerm: String!
│   ├── groups: JSON
│   ├── groupsTotal: Int
│   ├── hrtime: String
│   ├── isEmpty: Boolean
│   ├── items: [searchItems]  ‹ISearchItems›
│   │   ├── component: String
│   │   ├── date: String
│   │   ├── description: String
│   │   ├── emit: String
│   │   ├── group: String
│   │   ├── imageUrl: String
│   │   ├── payload: JSON
│   │   ├── route: searchItemsRoute  ‹ISearchItemsRoute›
│   │   │   ├── path: String
│   │   │   └── query: JSON
│   │   ├── title: String
│   │   └── tooltip: String
│   └── total: Int
├── searchConfig: searchConfig  ‹ISearchConfig›
│   └── config: searchConfigConfig  ‹ISearchConfigConfig›
│       └── bundles: [searchConfigConfigBundles]  ‹ISearchConfigConfigBundles›
│           ├── active: Boolean
│           ├── alias: String
│           ├── label: String
│           └── sortOrder: Int
├── seoConfig: seoConfigReturn  ‹ISeoConfigReturn›
│   ├── error: String
│   ├── routes: JSON
│   ├── settings: JSON
│   └── success: Boolean
├── shopAccountAddresses: shopAccountAddressesReturn  ‹IShopAccountAddressesReturn›
│   ├── addresses: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── shopAccountCartGet: shopAccountCartGetReturn  ‹IShopAccountCartGetReturn›
│   ├── error: String
│   ├── field: String
│   ├── lines: JSON
│   └── success: Boolean
├── shopAccountOrder: shopAccountOrderReturn  ‹IShopAccountOrderReturn›
│   ├── $id: String!
│   ├── error: String
│   ├── field: String
│   ├── sale: JSON
│   └── success: Boolean
├── shopAccountOrderDocument: shopAccountOrderDocumentReturn  ‹IShopAccountOrderDocumentReturn›
│   ├── $id: String!
│   ├── $kind: String!
│   ├── error: String
│   ├── field: String
│   ├── file: JSON
│   └── success: Boolean
├── shopAccountOrders: shopAccountOrdersReturn  ‹IShopAccountOrdersReturn›
│   ├── error: String
│   ├── field: String
│   ├── orders: JSON
│   └── success: Boolean
├── shopAccountRequest: shopAccountRequestReturn  ‹IShopAccountRequestReturn›
│   ├── $id: String!
│   ├── error: String
│   ├── field: String
│   ├── request: JSON
│   └── success: Boolean
├── shopAccountRequests: shopAccountRequestsReturn  ‹IShopAccountRequestsReturn›
│   ├── error: String
│   ├── field: String
│   ├── requests: JSON
│   └── success: Boolean
├── shopAccountWishlistGet: shopAccountWishlistGetReturn  ‹IShopAccountWishlistGetReturn›
│   ├── error: String
│   ├── field: String
│   ├── items: JSON
│   ├── slugs: JSON
│   └── success: Boolean
├── shopCaptchaChallenge: shopCaptchaChallengeReturn  ‹IShopCaptchaChallengeReturn›
│   ├── challenge: JSON
│   ├── error: String
│   └── success: Boolean
├── shopCartCheck: shopCartCheckReturn  ‹IShopCartCheckReturn›
│   ├── $lines: JSON!
│   ├── $shippingId: String
│   ├── cart: JSON
│   ├── error: String
│   └── success: Boolean
├── shopCatalog: shopCatalogReturn  ‹IShopCatalogReturn›
│   ├── catalog: JSON
│   ├── error: String
│   └── success: Boolean
├── shopCategoryPage: shopCategoryPageReturn  ‹IShopCategoryPageReturn›
│   ├── $slug: String!
│   ├── blocks: JSON
│   ├── error: String
│   └── success: Boolean
├── shopHome: shopHomeReturn  ‹IShopHomeReturn›
│   ├── blocks: JSON
│   ├── error: String
│   └── success: Boolean
├── shopInvoice: shopInvoiceReturn  ‹IShopInvoiceReturn›
│   ├── $token: String!
│   ├── error: String
│   ├── invoice: JSON
│   └── success: Boolean
├── shopItem: shopItemReturn  ‹IShopItemReturn›
│   ├── $slug: String!
│   ├── error: String
│   ├── item: JSON
│   └── success: Boolean
├── shopItems: shopItemsReturn  ‹IShopItemsReturn›
│   ├── $category: String
│   ├── $filter: JSON
│   ├── $offset: Int
│   ├── $search: String
│   ├── $sort: String
│   ├── category: String
│   ├── error: String
│   ├── facets: JSON
│   ├── items: JSON
│   ├── success: Boolean
│   └── total: Int
├── shopPage: shopPageReturn  ‹IShopPageReturn›
│   ├── $key: String!
│   ├── content: String
│   ├── error: String
│   └── success: Boolean
├── shopReference: shopReferenceReturn  ‹IShopReferenceReturn›
│   ├── $slug: String!
│   ├── error: String
│   ├── reference: JSON
│   └── success: Boolean
├── shopReferences: shopReferencesReturn  ‹IShopReferencesReturn›
│   ├── error: String
│   ├── references: JSON
│   └── success: Boolean
├── shopRequestStatus: shopRequestStatusReturn  ‹IShopRequestStatusReturn›
│   ├── $token: String!
│   ├── error: String
│   ├── field: String
│   ├── request: JSON
│   └── success: Boolean
├── shopSaleStatus: shopSaleStatusReturn  ‹IShopSaleStatusReturn›
│   ├── $token: String!
│   ├── error: String
│   ├── sale: JSON
│   └── success: Boolean
├── singleSearch: singleSearch  ‹ISingleSearch›
│   ├── $alias: String!
│   ├── $options: JSON
│   ├── $query: String
│   ├── count: Int
│   ├── limit: Int
│   ├── payload: JSON
│   ├── records: JSON
│   ├── success: Boolean
│   └── total: Int
├── sitePageDisplayMode: sitePageDisplayModeReturn  ‹ISitePageDisplayModeReturn›
│   ├── $slug: String!
│   ├── displayMode: String
│   └── success: Boolean
├── sitePageGet: sitePageGetReturn  ‹ISitePageGetReturn›
│   ├── $slug: String!
│   ├── page: JSON
│   └── success: Boolean
├── sitePageMenu: sitePageMenuReturn  ‹ISitePageMenuReturn›
│   ├── items: JSON
│   └── success: Boolean
├── storageRead: storageReadReturn  ‹IStorageReadReturn›
│   ├── $key: String!
│   ├── $name: String!
│   ├── createdAt: String
│   ├── data: JSON
│   ├── exists: Boolean
│   ├── id: String
│   ├── success: Boolean
│   └── updatedAt: String
├── systemVersion: systemVersionReturn  ‹ISystemVersionReturn›
│   ├── $buildId: String
│   ├── buildId: String
│   ├── current: JSON
│   ├── deploymentId: String
│   ├── error: String
│   ├── field: String
│   ├── own: JSON
│   └── success: Boolean
├── templateRender: templateRenderReturn  ‹ITemplateRenderReturn›
│   ├── $context: JSON
│   ├── $template: String!
│   ├── html: String
│   └── success: Boolean
├── textBlockBlock: textBlockBlockReturn  ‹ITextBlockBlockReturn›
│   ├── $key: String!
│   ├── block: JSON
│   ├── error: String
│   └── success: Boolean
├── timelineBestEntries: timelineBestEntriesReturn  ‹ITimelineBestEntriesReturn›
│   ├── $limit: Int
│   ├── $period: String
│   ├── entries: JSON
│   └── success: Boolean
├── timelineCommentsListing: timelineCommentsListing  ‹ITimelineCommentsListing›
│   ├── $entryId: String!
│   ├── $page: Int!
│   ├── $shareToken: String
│   ├── comments: [timelineCommentsListingComments]  ‹ITimelineCommentsListingComments›
│   │   ├── canDelete: Boolean
│   │   ├── comment: String
│   │   ├── createdAt: DateTime
│   │   ├── creator: timelineCommentsListingCommentsCreator  ‹ITimelineCommentsListingCommentsCreator›
│   │   │   ├── alias: String
│   │   │   ├── avatarUrl: String
│   │   │   └── id: String
│   │   ├── entryId: String
│   │   ├── id: String
│   │   ├── isFirst: Boolean
│   │   ├── isLast: Boolean
│   │   ├── payload: JSON
│   │   ├── state: timelineCommentsListingCommentsState  ‹ITimelineCommentsListingCommentsState›
│   │   │   ├── busy: Boolean
│   │   │   └── deleted: Boolean
│   │   └── userId: String
│   ├── hasNextPage: Boolean
│   ├── pages: Int
│   ├── success: Boolean
│   └── total: Int
├── timelineEntryEdit: timelineEntryEdit  ‹ITimelineEntryEdit›
│   ├── $entryId: ID!
│   ├── allowComments: Boolean
│   ├── anonymize: Boolean
│   ├── background: String
│   ├── category: JSON
│   ├── chart: JSON
│   ├── content: String
│   ├── draft: Boolean
│   ├── emotionState: JSON
│   ├── hasFiles: Boolean
│   ├── images: JSON
│   ├── isOwner: Boolean
│   ├── lifeEvent: JSON
│   ├── location: JSON
│   ├── public: Boolean
│   ├── searchDescription: String
│   ├── searchTitle: String
│   ├── story: String
│   ├── storyBlocks: JSON
│   ├── success: Boolean
│   ├── tags: JSON
│   ├── video: JSON
│   └── videoAllowed: Boolean
├── timelineEntryInfo: timelineEntryInfo  ‹ITimelineEntryInfo›
│   ├── $entryId: ID!
│   ├── info: timelineEntryInfoInfo  ‹ITimelineEntryInfoInfo›
│   │   ├── allowComments: Boolean
│   │   ├── anonymize: Boolean
│   │   ├── comments: timelineEntryInfoInfoComments  ‹ITimelineEntryInfoInfoComments›
│   │   │   ├── active: Boolean
│   │   │   └── total: Int
│   │   ├── draft: Boolean
│   │   └── public: Boolean
│   └── success: Boolean
├── timelineGlobalState: timelineGlobalStateReturn  ‹ITimelineGlobalStateReturn›
│   ├── clientsTotal: Int
│   └── entriesTotal: Int
├── timelineListing: timelineListing  ‹ITimelineListing›
│   ├── $options: timelineListingOptions!  ‹ITimelineListingOptions›
│   │   ├── categories: [String]
│   │   ├── category: String
│   │   ├── entryId: String
│   │   ├── listingId: ID!
│   │   ├── listingType: String
│   │   ├── page: Int!
│   │   ├── pageId: String
│   │   ├── postId: String
│   │   ├── search: String
│   │   ├── shareToken: String
│   │   ├── type: [String]
│   │   └── userId: ID
│   ├── entries: [timelineListingEntries]  ‹ITimelineListingEntries›
│   │   ├── component: String
│   │   ├── createdAt: DateTime!
│   │   ├── entryType: String!
│   │   ├── excerpt: String
│   │   ├── generated: Boolean
│   │   ├── id: String!
│   │   ├── lastEntry: Boolean!
│   │   ├── payload: JSON!
│   │   └── userId: ID!
│   └── params: timelineListingParams  ‹ITimelineListingParams›
│       ├── currentPage: Int
│       ├── hasNextPage: Boolean
│       ├── limit: Int
│       ├── single: Boolean
│       ├── totalEntries: Int
│       └── totalPages: Int
├── timelineLoadConfig: timelineLoadConfigReturn  ‹ITimelineLoadConfigReturn›
│   ├── config: JSON
│   ├── success: Boolean
│   ├── token: String
│   └── tokenId: String
├── timelineLoadEntry: timelineLoadEntry  ‹ITimelineLoadEntry›
│   ├── $options: timelineLoadEntryOptions!  ‹ITimelineLoadEntryOptions›
│   │   ├── entryId: String
│   │   └── shareToken: String
│   └── entry: timelineLoadEntryEntry  ‹ITimelineLoadEntryEntry›
│       ├── data: timelineLoadEntryEntryData  ‹ITimelineLoadEntryEntryData›
│       │   ├── anonymize: Boolean
│       │   ├── category: timelineLoadEntryEntryDataCategory  ‹ITimelineLoadEntryEntryDataCategory›
│       │   │   └── …
│       │   ├── classes: JSON
│       │   ├── classesBox: String
│       │   ├── content: String
│       │   ├── createdAt: DateTime
│       │   ├── creator: timelineLoadEntryEntryDataCreator  ‹ITimelineLoadEntryEntryDataCreator›
│       │   │   └── …
│       │   ├── dataPayload: JSON
│       │   ├── draft: Boolean
│       │   ├── files: timelineLoadEntryEntryDataFiles  ‹ITimelineLoadEntryEntryDataFiles›
│       │   │   └── …
│       │   ├── highlightUntil: String
│       │   ├── highlighted: Boolean
│       │   ├── id: ID
│       │   ├── info: timelineLoadEntryEntryDataInfo  ‹ITimelineLoadEntryEntryDataInfo›
│       │   │   └── …
│       │   ├── location: String
│       │   ├── payload: JSON
│       │   ├── public: Boolean
│       │   ├── score: Int
│       │   ├── styleBox: JSON
│       │   ├── styles: JSON
│       │   ├── tags: JSON
│       │   ├── title: String
│       │   ├── type: String
│       │   ├── userId: ID
│       │   └── version: String
│       ├── hrtime: String
│       ├── rules: timelineLoadEntryEntryRules  ‹ITimelineLoadEntryEntryRules›
│       │   ├── canDelete: Boolean
│       │   ├── canEdit: Boolean
│       │   └── hasMenu: Boolean
│       └── success: Boolean
├── timelineLoadPost: timelineLoadPostReturn  ‹ITimelineLoadPostReturn›
│   ├── $entryId: ID!
│   └── post: JSON
├── timelinePageDirectory: timelinePageDirectoryReturn  ‹ITimelinePageDirectoryReturn›
│   ├── $cursor: String
│   ├── $limit: Int
│   ├── $search: String
│   ├── hasNextPage: Boolean
│   ├── nextCursor: String
│   ├── pages: JSON
│   ├── success: Boolean
│   └── total: Int
├── timelinePageList: timelinePageListReturn  ‹ITimelinePageListReturn›
│   ├── max: Int
│   ├── pages: JSON
│   └── success: Boolean
├── timelinePageLoad: timelinePageLoadReturn  ‹ITimelinePageLoadReturn›
│   ├── $id: ID!
│   ├── $shareToken: String
│   ├── exists: Boolean
│   ├── page: JSON
│   └── success: Boolean
├── timelinePageMembers: timelinePageMembersReturn  ‹ITimelinePageMembersReturn›
│   ├── $id: ID!
│   ├── $shareToken: String
│   ├── members: JSON
│   ├── pending: JSON
│   ├── success: Boolean
│   └── total: Int
├── timelineTrendsTags: timelineTrendsTagsReturn  ‹ITimelineTrendsTagsReturn›
│   ├── $limit: Int
│   ├── $period: String
│   ├── success: Boolean
│   └── tags: JSON
├── tokenValidate: tokenValidateReturn  ‹ITokenValidateReturn›
│   ├── $token: String!
│   ├── expired: Boolean
│   ├── success: Boolean
│   └── valid: Boolean
├── userAliasExists: userAliasExists  ‹IUserAliasExists›
│   ├── $alias: String!
│   └── exists: Boolean
├── userCheckAuth: userCheckAuth  ‹IUserCheckAuth›
│   ├── $userRole: [String]
│   ├── authorized: Boolean
│   └── hasPromission: Boolean
├── userComparePassword: userComparePasswordReturn  ‹IUserComparePasswordReturn›
│   ├── $pwd: String!
│   └── success: Boolean
├── userEmailExists: userEmailExists  ‹IUserEmailExists›
│   ├── $email: String!
│   └── exists: Boolean
├── userGetById: userGetById  ‹IUserGetById›
│   ├── $id: String!
│   └── user: userGetByIdUser  ‹IUserGetByIdUser›
│       ├── active: Boolean
│       ├── confirmed: Boolean
│       ├── email: String
│       ├── id: String
│       ├── userRole: JSON
│       └── userType: String
├── userGetInfo: userGetInfo  ‹IUserGetInfo›
│   ├── $userId: ID!
│   ├── info: userGetInfoInfo  ‹IUserGetInfoInfo›
│   │   ├── alias: String
│   │   └── avatarUrl: String
│   └── success: Boolean
├── userGetMeta: userGetMeta  ‹IUserGetMeta›
│   ├── $userId: String!
│   └── meta: userMetaData  ‹IUserMetaData›
│       ├── alias: String
│       ├── avatarUrl: String
│       ├── email: String
│       ├── id: String
│       ├── lastLogin: DateTime
│       ├── role: JSON
│       ├── settings: userSettings  ‹IUserSettings›
│       │   ├── public: Boolean
│       │   ├── searchable: Boolean
│       │   ├── showEmail: Boolean
│       │   ├── showFullName: Boolean
│       │   ├── showLastSeen: Boolean
│       │   └── showReadReceipts: Boolean
│       ├── superUser: Boolean
│       ├── teaserPosition: JSON
│       ├── teaserUrl: String
│       └── userType: String
├── userHasAccess: userHasAccessReturn  ‹IUserHasAccessReturn›
│   ├── $role: JSON
│   ├── authorized: Boolean
│   └── permission: Boolean
├── userInfoCard: userInfoCardReturn  ‹IUserInfoCardReturn›
│   ├── $id: ID!
│   ├── info: JSON
│   └── success: Boolean
├── userInfoList: userInfoListReturn  ‹IUserInfoListReturn›
│   ├── $ids: JSON!
│   ├── count: Int
│   ├── infoList: JSON
│   └── success: Boolean
├── userList: userList  ‹IUserList›
│   ├── $pagination: pagination  ‹IPagination›
│   │   ├── limit: Int
│   │   └── offset: Int
│   ├── $userType: String
│   ├── records: [userListRecords]  ‹IUserListRecords›
│   │   ├── alias: String
│   │   ├── avatarUrl: String
│   │   ├── birthday: DateTime
│   │   ├── email: String
│   │   ├── gender: String
│   │   ├── id: ID
│   │   ├── lastLogin: DateTime
│   │   ├── superUser: Boolean
│   │   └── userType: String
│   └── total: Int
├── userLoadConfig: userLoadConfig  ‹IUserLoadConfig›
│   ├── authorized: Boolean
│   ├── meta: userMetaData  ‹IUserMetaData›
│   │   ├── alias: String
│   │   ├── avatarUrl: String
│   │   ├── email: String
│   │   ├── id: String
│   │   ├── lastLogin: DateTime
│   │   ├── role: JSON
│   │   ├── settings: userSettings  ‹IUserSettings›
│   │   │   ├── public: Boolean
│   │   │   ├── searchable: Boolean
│   │   │   ├── showEmail: Boolean
│   │   │   ├── showFullName: Boolean
│   │   │   ├── showLastSeen: Boolean
│   │   │   └── showReadReceipts: Boolean
│   │   ├── superUser: Boolean
│   │   ├── teaserPosition: JSON
│   │   ├── teaserUrl: String
│   │   └── userType: String
│   ├── refreshToken: String
│   └── userId: String
├── userLogout: userLogout  ‹IUserLogout›
│   └── success: Boolean
├── userMediaListing: userMediaListing  ‹IUserMediaListing›
│   ├── $mediaType: String
│   ├── $pagination: pagination!  ‹IPagination›
│   │   ├── limit: Int
│   │   └── offset: Int
│   ├── limit: Int
│   ├── offset: Int
│   ├── records: [userMediaListingRecords]  ‹IUserMediaListingRecords›
│   │   ├── createdAt: DateTime
│   │   ├── extension: String
│   │   ├── fileId: String
│   │   ├── id: String
│   │   ├── resources: JSON
│   │   ├── type: String
│   │   ├── updatedAt: DateTime
│   │   ├── url: String
│   │   └── userId: String
│   └── total: Int
├── userNotifyListing: userNotifyListing  ‹IUserNotifyListing›
│   ├── $filter: String
│   ├── $limit: Int
│   ├── $page: Int!
│   ├── $scope: String
│   ├── hasNextPage: Boolean
│   ├── records: [userNotifyListingRecords]  ‹IUserNotifyListingRecords›
│   │   ├── actions: [userNotifyListingRecordsActions]  ‹IUserNotifyListingRecordsActions›
│   │   │   ├── close: String
│   │   │   ├── delete: Boolean
│   │   │   ├── emit: String
│   │   │   ├── label: String
│   │   │   ├── payload: JSON
│   │   │   └── variant: String
│   │   ├── component: String
│   │   ├── date: DateTime
│   │   ├── flash: Boolean
│   │   ├── from: userNotifyListingRecordsFrom  ‹IUserNotifyListingRecordsFrom›
│   │   │   ├── alias: String
│   │   │   ├── avatarUrl: String
│   │   │   └── id: String
│   │   ├── identifier: String
│   │   ├── isLast: Boolean
│   │   ├── message: String
│   │   ├── notifyId: String
│   │   ├── payload: JSON
│   │   ├── removable: Boolean
│   │   ├── scope: String
│   │   ├── seen: Boolean
│   │   ├── title: String
│   │   ├── translate: Boolean
│   │   └── type: String
│   ├── state: userNotifyListingState  ‹IUserNotifyListingState›
│   │   ├── hasNew: Boolean
│   │   ├── total: Int
│   │   └── unread: Int
│   ├── success: Boolean
│   └── total: Int
├── userNotifyState: userNotifyState  ‹IUserNotifyState›
│   ├── $scope: String
│   ├── hasNew: Boolean
│   ├── total: Int
│   └── unread: Int
├── userProfileLoad: userProfileLoad  ‹IUserProfileLoad›
│   ├── $userId: String!
│   ├── params: userProfileParams  ‹IUserProfileParams›
│   │   ├── canView: Boolean
│   │   ├── isOwen: Boolean
│   │   ├── isPublic: Boolean
│   │   └── notExists: Boolean
│   ├── profile: userProfileData  ‹IUserProfileData›
│   │   ├── alias: String
│   │   ├── avatarUrl: String
│   │   ├── birthday: String
│   │   ├── createdAt: String
│   │   ├── description: String
│   │   ├── email: String
│   │   ├── fullName: String
│   │   ├── gender: String
│   │   ├── isAdmin: Boolean
│   │   ├── lastLogin: String
│   │   ├── online: Boolean
│   │   ├── teaserPosition: JSON
│   │   ├── teaserUrl: String
│   │   ├── userId: String
│   │   └── userType: String
│   ├── relation: userRelation  ‹IUserRelation›
│   │   ├── blockedBy: String
│   │   ├── id: String
│   │   ├── relationId: String
│   │   ├── requestBy: String
│   │   ├── sourceId: String
│   │   ├── status: String
│   │   └── targetId: String
│   ├── success: Boolean
│   └── userId: String
├── userRelationCounts: userRelationCountsReturn  ‹IUserRelationCountsReturn›
│   ├── accepted: Int
│   ├── blocked: Int
│   ├── incoming: Int
│   ├── outgoing: Int
│   └── success: Boolean
├── userRelationList: userRelationListReturn  ‹IUserRelationListReturn›
│   ├── $limit: Int!
│   ├── $offset: Int!
│   ├── $search: String
│   ├── $sort: String
│   ├── $status: String
│   ├── list: JSON
│   ├── success: Boolean
│   └── total: Int
├── userRelationState: userRelationStateReturn  ‹IUserRelationStateReturn›
│   ├── $sourceId: ID
│   ├── $targetId: ID
│   ├── relation: userRelation  ‹IUserRelation›
│   │   ├── blockedBy: String
│   │   ├── id: String
│   │   ├── relationId: String
│   │   ├── requestBy: String
│   │   ├── sourceId: String
│   │   ├── status: String
│   │   └── targetId: String
│   └── success: Boolean
├── userRelationSuggestions: userRelationSuggestionsReturn  ‹IUserRelationSuggestionsReturn›
│   ├── $limit: Int
│   ├── list: JSON
│   └── success: Boolean
├── userTablesCommentCounts: userTablesCommentCountsReturn  ‹IUserTablesCommentCountsReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesCommentList: userTablesCommentListReturn  ‹IUserTablesCommentListReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesGet: userTablesGetReturn  ‹IUserTablesGetReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesList: userTablesListReturn  ‹IUserTablesListReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesMemberList: userTablesMemberListReturn  ‹IUserTablesMemberListReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesNotifyGet: userTablesNotifyGetReturn  ‹IUserTablesNotifyGetReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRowGet: userTablesRowGetReturn  ‹IUserTablesRowGetReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRowHistory: userTablesRowHistoryReturn  ‹IUserTablesRowHistoryReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRowList: userTablesRowListReturn  ‹IUserTablesRowListReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRuleList: userTablesRuleListReturn  ‹IUserTablesRuleListReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesSettingsGet: userTablesSettingsGetReturn  ‹IUserTablesSettingsGetReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesShareList: userTablesShareListReturn  ‹IUserTablesShareListReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesSharePublicGet: userTablesSharePublicGetReturn  ‹IUserTablesSharePublicGetReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesSharePublicRows: userTablesSharePublicRowsReturn  ‹IUserTablesSharePublicRowsReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesStats: userTablesStatsReturn  ‹IUserTablesStatsReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
└── userTablesTrashList: userTablesTrashListReturn  ‹IUserTablesTrashListReturn›
    ├── $input: JSON
    ├── data: JSON
    ├── error: String
    └── success: Boolean
```

## Mutation

```text
Mutation  ‹IMutation›
├── accountSelfDelete: accountSelfDeleteReturn  ‹IAccountSelfDeleteReturn›
│   ├── $userId: String!
│   └── success: Boolean
├── accountSelfUpdate: accountSelfUpdateReturn  ‹IAccountSelfUpdateReturn›
│   ├── $accountData: accountUpdateData!  ‹IAccountUpdateData›
│   │   ├── alias: String!
│   │   ├── birthday: String
│   │   ├── description: userDescriptionInput!  ‹IUserDescriptionInput›
│   │   │   └── html: String!
│   │   ├── details: userDetailsInput  ‹IUserDetailsInput›
│   │   │   ├── firstname: String
│   │   │   └── lastname: String
│   │   ├── gender: String!
│   │   ├── id: ID!
│   │   └── settings: userSettingsInput!  ‹IUserSettingsInput›
│   │       ├── public: Boolean!
│   │       ├── searchable: Boolean!
│   │       ├── showEmail: Boolean!
│   │       ├── showFullName: Boolean!
│   │       ├── showLastSeen: Boolean
│   │       └── showReadReceipts: Boolean
│   └── success: Boolean
├── accountSelfUpdateSettings: accountSelfUpdateSettingsReturn  ‹IAccountSelfUpdateSettingsReturn›
│   ├── $settings: userSettingsInput!  ‹IUserSettingsInput›
│   │   ├── public: Boolean!
│   │   ├── searchable: Boolean!
│   │   ├── showEmail: Boolean!
│   │   ├── showFullName: Boolean!
│   │   ├── showLastSeen: Boolean
│   │   └── showReadReceipts: Boolean
│   ├── $userId: String!
│   └── success: Boolean
├── adminAddRole: adminAddRoleReturn  ‹IAdminAddRoleReturn›
│   ├── $active: Boolean!
│   ├── $userId: ID!
│   ├── $userRole: String!
│   └── success: JSON
├── adminAddUserRole: adminAddUserRoleReturn  ‹IAdminAddUserRoleReturn›
│   ├── $state: Boolean!
│   ├── $userId: ID!
│   ├── $userRole: String!
│   └── success: Boolean
├── adminAdminDelete: adminAdminDeleteReturn  ‹IAdminAdminDeleteReturn›
│   ├── $userId: ID!
│   └── success: Boolean
├── adminBrandInstanceCreate: adminBrandInstanceCreateReturn  ‹IAdminBrandInstanceCreateReturn›
│   ├── $key: String!
│   ├── $name: String
│   ├── brand: JSON
│   ├── error: String
│   ├── field: String
│   ├── instances: JSON
│   └── success: Boolean
├── adminBrandInstanceRemove: adminBrandInstanceRemoveReturn  ‹IAdminBrandInstanceRemoveReturn›
│   ├── $key: String!
│   ├── brand: JSON
│   ├── error: String
│   ├── field: String
│   ├── instances: JSON
│   └── success: Boolean
├── adminBrandLogoUpload: adminBrandLogoUploadReturn  ‹IAdminBrandLogoUploadReturn›
│   ├── $file: [Upload]!
│   ├── $key: String!
│   ├── brand: JSON
│   ├── error: String
│   ├── field: String
│   ├── instances: JSON
│   └── success: Boolean
├── adminBrandSave: adminBrandSaveReturn  ‹IAdminBrandSaveReturn›
│   ├── $active: Boolean
│   ├── $key: String!
│   ├── $name: String
│   ├── $subtitle: String
│   ├── $title: String
│   ├── brand: JSON
│   ├── error: String
│   ├── field: String
│   ├── instances: JSON
│   └── success: Boolean
├── adminCronRun: adminCronRunReturn  ‹IAdminCronRunReturn›
│   ├── $name: String!
│   ├── error: String
│   ├── run: JSON
│   └── success: Boolean
├── adminDocumentTemplateReset: adminDocumentTemplateResetReturn  ‹IAdminDocumentTemplateResetReturn›
│   ├── $key: String!
│   ├── error: String
│   └── success: Boolean
├── adminDocumentTemplateSaveJsx: adminDocumentTemplateSaveJsxReturn  ‹IAdminDocumentTemplateSaveJsxReturn›
│   ├── $jsx: String!
│   ├── $key: String!
│   ├── error: String
│   ├── errors: JSON
│   └── success: Boolean
├── adminDocumentTemplateSaveSettings: adminDocumentTemplateSaveSettingsReturn  ‹IAdminDocumentTemplateSaveSettingsReturn›
│   ├── $key: String!
│   ├── $settings: JSON!
│   ├── error: String
│   └── success: Boolean
├── adminFlowDelete: adminFlowDeleteReturn  ‹IAdminFlowDeleteReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminFlowSave: adminFlowSaveReturn  ‹IAdminFlowSaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── id: ID
│   └── success: Boolean
├── adminLegalPageRemove: adminLegalPageRemoveReturn  ‹IAdminLegalPageRemoveReturn›
│   ├── $slug: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminLegalPageSave: adminLegalPageSaveReturn  ‹IAdminLegalPageSaveReturn›
│   ├── $content: String
│   ├── $isNew: Boolean
│   ├── $name: String
│   ├── $slug: String!
│   ├── $title: String!
│   ├── error: String
│   ├── field: String
│   ├── page: JSON
│   └── success: Boolean
├── adminLegalPageSetActive: adminLegalPageSetActiveReturn  ‹IAdminLegalPageSetActiveReturn›
│   ├── $active: Boolean!
│   ├── $slug: String!
│   ├── error: String
│   ├── field: String
│   ├── page: JSON
│   └── success: Boolean
├── adminLocaleCreate: adminLocaleCreateReturn  ‹IAdminLocaleCreateReturn›
│   ├── $code: String!
│   ├── $name: String!
│   ├── $timezone: String!
│   ├── error: String
│   ├── field: String
│   ├── locale: JSON
│   └── success: Boolean
├── adminLocaleRemove: adminLocaleRemoveReturn  ‹IAdminLocaleRemoveReturn›
│   ├── $code: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminLocaleSetActive: adminLocaleSetActiveReturn  ‹IAdminLocaleSetActiveReturn›
│   ├── $active: Boolean!
│   ├── $code: String!
│   ├── error: String
│   ├── field: String
│   ├── locale: JSON
│   └── success: Boolean
├── adminLocaleSetTimezone: adminLocaleSetTimezoneReturn  ‹IAdminLocaleSetTimezoneReturn›
│   ├── $code: String!
│   ├── $timezone: String!
│   ├── error: String
│   ├── field: String
│   ├── locale: JSON
│   └── success: Boolean
├── adminMailSettingsSave: adminMailSettingsSaveReturn  ‹IAdminMailSettingsSaveReturn›
│   ├── $settings: String!
│   ├── error: String
│   ├── field: String
│   ├── settings: JSON
│   └── success: Boolean
├── adminMailSettingsTest: adminMailSettingsTestReturn  ‹IAdminMailSettingsTestReturn›
│   ├── $email: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminMailTemplateReset: adminMailTemplateResetReturn  ‹IAdminMailTemplateResetReturn›
│   ├── $key: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminMailTemplateSaveJsx: adminMailTemplateSaveJsxReturn  ‹IAdminMailTemplateSaveJsxReturn›
│   ├── $jsx: String!
│   ├── $key: String!
│   ├── error: String
│   ├── errors: JSON
│   ├── field: String
│   └── success: Boolean
├── adminMailTemplateSubject: adminMailTemplateSubjectReturn  ‹IAdminMailTemplateSubjectReturn›
│   ├── $key: String!
│   ├── $subject: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminMailTemplateTestJsx: adminMailTemplateTestJsxReturn  ‹IAdminMailTemplateTestJsxReturn›
│   ├── $attachments: JSON
│   ├── $documents: JSON
│   ├── $email: String!
│   ├── $jsx: String!
│   ├── $key: String!
│   ├── $locale: String
│   ├── error: String
│   ├── errors: JSON
│   ├── field: String
│   └── success: Boolean
├── adminMinecraftBackup: adminMinecraftBackupReturn  ‹IAdminMinecraftBackupReturn›
│   ├── $serverId: String!
│   ├── error: String
│   ├── file: String
│   ├── size: Int
│   └── success: Boolean
├── adminMinecraftBackupLink: adminMinecraftBackupLinkReturn  ‹IAdminMinecraftBackupLinkReturn›
│   ├── $file: String!
│   ├── $serverId: String!
│   ├── error: String
│   ├── success: Boolean
│   └── token: String
├── adminMinecraftBackupSettingsSave: adminMinecraftBackupSettingsSaveReturn  ‹IAdminMinecraftBackupSettingsSaveReturn›
│   ├── $settings: JSON!
│   ├── error: String
│   ├── settings: JSON
│   └── success: Boolean
├── adminMinecraftBdsInstall: adminMinecraftBdsInstallReturn  ‹IAdminMinecraftBdsInstallReturn›
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftBlockPass: adminMinecraftBlockPassReturn  ‹IAdminMinecraftBlockPassReturn›
│   ├── $blocked: Boolean
│   ├── $id: String!
│   ├── entry: JSON
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftBroadcast: adminMinecraftBroadcastReturn  ‹IAdminMinecraftBroadcastReturn›
│   ├── $message: String!
│   ├── $mode: String
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftCreatePass: adminMinecraftCreatePassReturn  ‹IAdminMinecraftCreatePassReturn›
│   ├── $gamertag: String!
│   ├── entry: JSON
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftCreateServer: adminMinecraftCreateServerReturn  ‹IAdminMinecraftCreateServerReturn›
│   ├── $autostart: Boolean
│   ├── $gamemode: String!
│   ├── $maxPlayers: Int
│   ├── $name: String!
│   ├── error: String
│   ├── server: JSON
│   └── success: Boolean
├── adminMinecraftDeleteBackup: adminMinecraftDeleteBackupReturn  ‹IAdminMinecraftDeleteBackupReturn›
│   ├── $file: String!
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftDeletePass: adminMinecraftDeletePassReturn  ‹IAdminMinecraftDeletePassReturn›
│   ├── $id: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftDeleteServer: adminMinecraftDeleteServerReturn  ‹IAdminMinecraftDeleteServerReturn›
│   ├── $deleteFiles: Boolean
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftGameruleSet: adminMinecraftGameruleSetReturn  ‹IAdminMinecraftGameruleSetReturn›
│   ├── $name: String!
│   ├── $serverId: String!
│   ├── $value: Boolean!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftKickPlayer: adminMinecraftKickPlayerReturn  ‹IAdminMinecraftKickPlayerReturn›
│   ├── $name: String!
│   ├── $reason: String
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftMessagePlayer: adminMinecraftMessagePlayerReturn  ‹IAdminMinecraftMessagePlayerReturn›
│   ├── $message: String!
│   ├── $mode: String
│   ├── $name: String!
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftQuestAdvance: adminMinecraftQuestAdvanceReturn  ‹IAdminMinecraftQuestAdvanceReturn›
│   ├── $gamertag: String!
│   ├── $id: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftQuestDelete: adminMinecraftQuestDeleteReturn  ‹IAdminMinecraftQuestDeleteReturn›
│   ├── $id: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftQuestSave: adminMinecraftQuestSaveReturn  ‹IAdminMinecraftQuestSaveReturn›
│   ├── $id: String
│   ├── $quest: JSON!
│   ├── $serverId: String!
│   ├── error: String
│   ├── quest: JSON
│   └── success: Boolean
├── adminMinecraftQuestSetStatus: adminMinecraftQuestSetStatusReturn  ‹IAdminMinecraftQuestSetStatusReturn›
│   ├── $id: String!
│   ├── $status: String!
│   ├── error: String
│   ├── quest: JSON
│   └── success: Boolean
├── adminMinecraftRestart: adminMinecraftRestartReturn  ‹IAdminMinecraftRestartReturn›
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftRestoreBackup: adminMinecraftRestoreBackupReturn  ‹IAdminMinecraftRestoreBackupReturn›
│   ├── $file: String!
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftSendCommand: adminMinecraftSendCommandReturn  ‹IAdminMinecraftSendCommandReturn›
│   ├── $command: String!
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftSetPassWindow: adminMinecraftSetPassWindowReturn  ‹IAdminMinecraftSetPassWindowReturn›
│   ├── $from: Int
│   ├── $id: String!
│   ├── $to: Int
│   ├── entry: JSON
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftSetServerPort: adminMinecraftSetServerPortReturn  ‹IAdminMinecraftSetServerPortReturn›
│   ├── $port: Int!
│   ├── $serverId: String!
│   ├── error: String
│   ├── server: JSON
│   └── success: Boolean
├── adminMinecraftStart: adminMinecraftStartReturn  ‹IAdminMinecraftStartReturn›
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftStop: adminMinecraftStopReturn  ‹IAdminMinecraftStopReturn›
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftTimeSet: adminMinecraftTimeSetReturn  ‹IAdminMinecraftTimeSetReturn›
│   ├── $phase: String!
│   ├── $serverId: String!
│   ├── error: String
│   └── success: Boolean
├── adminMinecraftUpdateServer: adminMinecraftUpdateServerReturn  ‹IAdminMinecraftUpdateServerReturn›
│   ├── $autostart: Boolean
│   ├── $gamemode: String!
│   ├── $maxPlayers: Int
│   ├── $name: String!
│   ├── $serverId: String!
│   ├── error: String
│   ├── restartRequired: Boolean
│   ├── server: JSON
│   └── success: Boolean
├── adminMinecraftWorldSave: adminMinecraftWorldSaveReturn  ‹IAdminMinecraftWorldSaveReturn›
│   ├── $serverId: String!
│   ├── $settings: JSON!
│   ├── error: String
│   ├── restartRequired: Boolean
│   ├── settings: JSON
│   └── success: Boolean
├── adminMonitorKill: adminMonitorKillReturn  ‹IAdminMonitorKillReturn›
│   ├── $pid: Int!
│   ├── $signal: String
│   ├── error: String
│   └── success: Boolean
├── adminMonitorThresholdsSave: adminMonitorThresholdsSaveReturn  ‹IAdminMonitorThresholdsSaveReturn›
│   ├── $thresholds: JSON!
│   ├── error: String
│   ├── success: Boolean
│   └── thresholds: JSON
├── adminPageCreate: adminPageCreateReturn  ‹IAdminPageCreateReturn›
│   ├── $values: JSON!
│   ├── page: JSON
│   └── success: Boolean
├── adminPageDelete: adminPageDeleteReturn  ‹IAdminPageDeleteReturn›
│   ├── $id: ID!
│   └── success: Boolean
├── adminPageFileUpload: adminPageFileUploadReturn  ‹IAdminPageFileUploadReturn›
│   ├── $file: [Upload]!
│   ├── success: Boolean
│   └── url: String
├── adminPageImageDiscard: adminPageImageDiscardReturn  ‹IAdminPageImageDiscardReturn›
│   ├── $urls: [String]!
│   ├── removed: Int
│   └── success: Boolean
├── adminPageImageKeep: adminPageImageKeepReturn  ‹IAdminPageImageKeepReturn›
│   ├── $urls: [String]!
│   ├── missing: JSON
│   └── success: Boolean
├── adminPageImageUpload: adminPageImageUploadReturn  ‹IAdminPageImageUploadReturn›
│   ├── $file: [Upload]!
│   ├── success: Boolean
│   └── url: String
├── adminPageUpdate: adminPageUpdateReturn  ‹IAdminPageUpdateReturn›
│   ├── $id: ID!
│   ├── $values: JSON!
│   ├── page: JSON
│   └── success: Boolean
├── adminPluginAdopt: adminPluginAdoptReturn  ‹IAdminPluginAdoptReturn›
│   ├── $pluginId: String!
│   ├── error: String
│   ├── errors: JSON
│   ├── plugin: JSON
│   └── success: Boolean
├── adminPluginBuildDev: adminPluginBuildDevReturn  ‹IAdminPluginBuildDevReturn›
│   ├── $pluginId: String!
│   ├── $reinstall: Boolean
│   ├── error: String
│   ├── errors: JSON
│   ├── success: Boolean
│   └── synced: Boolean
├── adminPluginConfigSet: adminPluginConfigSetReturn  ‹IAdminPluginConfigSetReturn›
│   ├── $pluginId: String!
│   ├── $values: String!
│   ├── error: String
│   ├── errors: JSON
│   ├── success: Boolean
│   └── values: JSON
├── adminPluginCreateDraft: adminPluginCreateDraftReturn  ‹IAdminPluginCreateDraftReturn›
│   ├── $name: String!
│   ├── $scope: [String]
│   ├── $scopeProtected: Boolean
│   ├── $slots: [String]
│   ├── error: String
│   ├── errors: JSON
│   ├── plugin: JSON
│   └── success: Boolean
├── adminPluginDeployDev: adminPluginDeployDevReturn  ‹IAdminPluginDeployDevReturn›
│   ├── $bump: String!
│   ├── $pluginId: String!
│   ├── error: String
│   ├── errors: JSON
│   ├── plugin: JSON
│   └── success: Boolean
├── adminPluginFileWrite: adminPluginFileWriteReturn  ‹IAdminPluginFileWriteReturn›
│   ├── $content: String!
│   ├── $path: String!
│   ├── $pluginId: String!
│   ├── error: String
│   ├── errors: JSON
│   └── success: Boolean
├── adminPluginInstallDev: adminPluginInstallDevReturn  ‹IAdminPluginInstallDevReturn›
│   ├── $pluginId: String!
│   ├── error: String
│   ├── errors: JSON
│   └── success: Boolean
├── adminPluginPurgeData: adminPluginPurgeDataReturn  ‹IAdminPluginPurgeDataReturn›
│   ├── $pluginId: String!
│   ├── deleted: Int
│   ├── error: String
│   ├── errors: JSON
│   └── success: Boolean
├── adminPluginReleaseDelete: adminPluginReleaseDeleteReturn  ‹IAdminPluginReleaseDeleteReturn›
│   ├── $pluginId: String!
│   ├── $version: String!
│   ├── error: String
│   ├── errors: JSON
│   ├── success: Boolean
│   └── version: String
├── adminPluginRemove: adminPluginRemoveReturn  ‹IAdminPluginRemoveReturn›
│   ├── $pluginId: String!
│   ├── error: String
│   ├── errors: JSON
│   └── success: Boolean
├── adminPluginRemoveUnknown: adminPluginRemoveUnknownReturn  ‹IAdminPluginRemoveUnknownReturn›
│   ├── $pluginId: String!
│   ├── error: String
│   ├── errors: JSON
│   └── success: Boolean
├── adminPluginSetScope: adminPluginSetScopeReturn  ‹IAdminPluginSetScopeReturn›
│   ├── $pluginId: String!
│   ├── $scope: [String]!
│   ├── error: String
│   ├── errors: JSON
│   ├── scope: JSON
│   └── success: Boolean
├── adminPluginSetStatus: adminPluginSetStatusReturn  ‹IAdminPluginSetStatusReturn›
│   ├── $pluginId: String!
│   ├── $status: String!
│   ├── error: String
│   ├── errors: JSON
│   ├── plugin: JSON
│   └── success: Boolean
├── adminPluginUpload: adminPluginUploadReturn  ‹IAdminPluginUploadReturn›
│   ├── $file: [Upload]!
│   ├── error: String
│   ├── errors: JSON
│   ├── plugin: JSON
│   └── success: Boolean
├── adminRoleAdd: adminRoleAddReturn  ‹IAdminRoleAddReturn›
│   ├── $roles: JSON!
│   ├── $userId: ID!
│   ├── success: Boolean
│   └── user: JSON
├── adminRoleUpdate: adminRoleUpdateReturn  ‹IAdminRoleUpdateReturn›
│   ├── $action: String!
│   ├── $role: String!
│   ├── $to: String
│   ├── $userId: ID!
│   ├── success: Boolean
│   └── user: JSON
├── adminSeoRouteDelete: adminSeoRouteDeleteReturn  ‹IAdminSeoRouteDeleteReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminSeoRouteSave: adminSeoRouteSaveReturn  ‹IAdminSeoRouteSaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── route: JSON
│   └── success: Boolean
├── adminSeoSettingsSave: adminSeoSettingsSaveReturn  ‹IAdminSeoSettingsSaveReturn›
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── settings: JSON
│   └── success: Boolean
├── adminSeoSitemap: adminSeoSitemapReturn  ‹IAdminSeoSitemapReturn›
│   ├── error: String
│   ├── field: String
│   ├── sitemap: JSON
│   └── success: Boolean
├── adminShopCategoryDelete: adminShopCategoryDeleteReturn  ‹IAdminShopCategoryDeleteReturn›
│   ├── $id: ID!
│   ├── categories: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopCategoryMove: adminShopCategoryMoveReturn  ‹IAdminShopCategoryMoveReturn›
│   ├── $direction: String!
│   ├── $id: ID!
│   ├── categories: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopCategoryPlace: adminShopCategoryPlaceReturn  ‹IAdminShopCategoryPlaceReturn›
│   ├── $id: ID!
│   ├── $index: Int!
│   ├── $parentId: ID
│   ├── categories: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopCategorySave: adminShopCategorySaveReturn  ‹IAdminShopCategorySaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── categories: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopChannelDelete: adminShopChannelDeleteReturn  ‹IAdminShopChannelDeleteReturn›
│   ├── $id: ID!
│   ├── channels: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopChannelSave: adminShopChannelSaveReturn  ‹IAdminShopChannelSaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── channels: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopCheckoutPaymentSave: adminShopCheckoutPaymentSaveReturn  ‹IAdminShopCheckoutPaymentSaveReturn›
│   ├── $id: ID!
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── payments: JSON
│   ├── shippings: JSON
│   └── success: Boolean
├── adminShopCheckoutShippingSave: adminShopCheckoutShippingSaveReturn  ‹IAdminShopCheckoutShippingSaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── payments: JSON
│   ├── shippings: JSON
│   └── success: Boolean
├── adminShopCustomerSave: adminShopCustomerSaveReturn  ‹IAdminShopCustomerSaveReturn›
│   ├── $id: ID!
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopFieldDelete: adminShopFieldDeleteReturn  ‹IAdminShopFieldDeleteReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── sets: JSON
│   └── success: Boolean
├── adminShopFieldSave: adminShopFieldSaveReturn  ‹IAdminShopFieldSaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── sets: JSON
│   └── success: Boolean
├── adminShopFolderRemove: adminShopFolderRemoveReturn  ‹IAdminShopFolderRemoveReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── folder: JSON
│   ├── folders: JSON
│   ├── item: JSON
│   ├── items: JSON
│   └── success: Boolean
├── adminShopFolderSave: adminShopFolderSaveReturn  ‹IAdminShopFolderSaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── folder: JSON
│   ├── folders: JSON
│   ├── item: JSON
│   ├── items: JSON
│   └── success: Boolean
├── adminShopImageDiscard: adminShopImageDiscardReturn  ‹IAdminShopImageDiscardReturn›
│   ├── $ids: JSON!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopImageUpload: adminShopImageUploadReturn  ‹IAdminShopImageUploadReturn›
│   ├── $file: [Upload]!
│   ├── $refType: String!
│   ├── error: String
│   ├── field: String
│   ├── image: JSON
│   └── success: Boolean
├── adminShopItemBulk: adminShopItemBulkReturn  ‹IAdminShopItemBulkReturn›
│   ├── $values: JSON!
│   ├── changed: Int
│   ├── error: String
│   ├── field: String
│   ├── skipped: Int
│   └── success: Boolean
├── adminShopItemDelete: adminShopItemDeleteReturn  ‹IAdminShopItemDeleteReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopItemDuplicate: adminShopItemDuplicateReturn  ‹IAdminShopItemDuplicateReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── item: JSON
│   └── success: Boolean
├── adminShopItemSave: adminShopItemSaveReturn  ‹IAdminShopItemSaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── item: JSON
│   └── success: Boolean
├── adminShopItemVariantSave: adminShopItemVariantSaveReturn  ‹IAdminShopItemVariantSaveReturn›
│   ├── $itemId: ID!
│   ├── $optionIds: JSON!
│   ├── error: String
│   ├── optionIds: JSON
│   ├── success: Boolean
│   └── variants: JSON
├── adminShopItemVariantUpdate: adminShopItemVariantUpdateReturn  ‹IAdminShopItemVariantUpdateReturn›
│   ├── $itemId: ID!
│   ├── $values: JSON!
│   ├── $variantId: ID!
│   ├── error: String
│   ├── optionIds: JSON
│   ├── success: Boolean
│   └── variants: JSON
├── adminShopLayoutDiscard: adminShopLayoutDiscardReturn  ‹IAdminShopLayoutDiscardReturn›
│   ├── $category: ID
│   ├── error: String
│   ├── field: String
│   ├── layout: JSON
│   └── success: Boolean
├── adminShopLayoutPublish: adminShopLayoutPublishReturn  ‹IAdminShopLayoutPublishReturn›
│   ├── $category: ID
│   ├── error: String
│   ├── field: String
│   ├── layout: JSON
│   └── success: Boolean
├── adminShopLayoutSave: adminShopLayoutSaveReturn  ‹IAdminShopLayoutSaveReturn›
│   ├── $blocks: JSON!
│   ├── $category: ID
│   ├── error: String
│   ├── field: String
│   ├── layout: JSON
│   └── success: Boolean
├── adminShopLibraryCopy: adminShopLibraryCopyReturn  ‹IAdminShopLibraryCopyReturn›
│   ├── $ids: JSON!
│   ├── $refType: String!
│   ├── error: String
│   ├── field: String
│   ├── folder: JSON
│   ├── folders: JSON
│   ├── item: JSON
│   ├── items: JSON
│   └── success: Boolean
├── adminShopLibraryRemove: adminShopLibraryRemoveReturn  ‹IAdminShopLibraryRemoveReturn›
│   ├── $ids: JSON!
│   ├── error: String
│   ├── field: String
│   ├── folder: JSON
│   ├── folders: JSON
│   ├── item: JSON
│   ├── items: JSON
│   └── success: Boolean
├── adminShopLibrarySave: adminShopLibrarySaveReturn  ‹IAdminShopLibrarySaveReturn›
│   ├── $id: ID!
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── folder: JSON
│   ├── folders: JSON
│   ├── item: JSON
│   ├── items: JSON
│   └── success: Boolean
├── adminShopLibraryUpload: adminShopLibraryUploadReturn  ‹IAdminShopLibraryUploadReturn›
│   ├── $file: [Upload]!
│   ├── $folderId: ID
│   ├── error: String
│   ├── field: String
│   ├── folder: JSON
│   ├── folders: JSON
│   ├── item: JSON
│   ├── items: JSON
│   └── success: Boolean
├── adminShopNumberSave: adminShopNumberSaveReturn  ‹IAdminShopNumberSaveReturn›
│   ├── $key: String!
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── numberRange: JSON
│   └── success: Boolean
├── adminShopOfferOrderStatus: adminShopOfferOrderStatusReturn  ‹IAdminShopOfferOrderStatusReturn›
│   ├── $orderId: ID!
│   ├── $status: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopOfferPayment: adminShopOfferPaymentReturn  ‹IAdminShopOfferPaymentReturn›
│   ├── $orderId: ID!
│   ├── $status: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopOfferSave: adminShopOfferSaveReturn  ‹IAdminShopOfferSaveReturn›
│   ├── $requestId: ID!
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopOfferSend: adminShopOfferSendReturn  ‹IAdminShopOfferSendReturn›
│   ├── $requestId: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopOfferWithdraw: adminShopOfferWithdrawReturn  ‹IAdminShopOfferWithdrawReturn›
│   ├── $requestId: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopPageIndexing: adminShopPageIndexingReturn  ‹IAdminShopPageIndexingReturn›
│   ├── $indexing: Boolean!
│   ├── error: String
│   ├── field: String
│   ├── indexing: Boolean
│   ├── pages: JSON
│   └── success: Boolean
├── adminShopPageSave: adminShopPageSaveReturn  ‹IAdminShopPageSaveReturn›
│   ├── $content: String!
│   ├── $key: String!
│   ├── error: String
│   ├── field: String
│   ├── indexing: Boolean
│   ├── pages: JSON
│   └── success: Boolean
├── adminShopReferenceDelete: adminShopReferenceDeleteReturn  ‹IAdminShopReferenceDeleteReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── references: JSON
│   └── success: Boolean
├── adminShopReferenceMove: adminShopReferenceMoveReturn  ‹IAdminShopReferenceMoveReturn›
│   ├── $direction: String!
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── references: JSON
│   └── success: Boolean
├── adminShopReferenceSave: adminShopReferenceSaveReturn  ‹IAdminShopReferenceSaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── references: JSON
│   └── success: Boolean
├── adminShopRequestDelete: adminShopRequestDeleteReturn  ‹IAdminShopRequestDeleteReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopRequestNotifySave: adminShopRequestNotifySaveReturn  ‹IAdminShopRequestNotifySaveReturn›
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── notify: JSON
│   └── success: Boolean
├── adminShopRequestStatus: adminShopRequestStatusReturn  ‹IAdminShopRequestStatusReturn›
│   ├── $id: ID!
│   ├── $status: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminShopSaleUpdate: adminShopSaleUpdateReturn  ‹IAdminShopSaleUpdateReturn›
│   ├── $field: String!
│   ├── $id: ID!
│   ├── $value: String!
│   ├── error: String
│   ├── field: String
│   ├── sales: JSON
│   └── success: Boolean
├── adminShopSettingsSave: adminShopSettingsSaveReturn  ‹IAdminShopSettingsSaveReturn›
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── settings: JSON
│   └── success: Boolean
├── adminShopTaxDelete: adminShopTaxDeleteReturn  ‹IAdminShopTaxDeleteReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── success: Boolean
│   └── taxRates: JSON
├── adminShopTaxSave: adminShopTaxSaveReturn  ‹IAdminShopTaxSaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── success: Boolean
│   └── taxRates: JSON
├── adminShopVariantGroupDelete: adminShopVariantGroupDeleteReturn  ‹IAdminShopVariantGroupDeleteReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── groups: JSON
│   └── success: Boolean
├── adminShopVariantGroupSave: adminShopVariantGroupSaveReturn  ‹IAdminShopVariantGroupSaveReturn›
│   ├── $id: ID
│   ├── $values: JSON!
│   ├── error: String
│   ├── groups: JSON
│   └── success: Boolean
├── adminSystemBuildDeploy: adminSystemBuildDeployReturn  ‹IAdminSystemBuildDeployReturn›
│   ├── $app: String
│   ├── error: String
│   ├── field: String
│   ├── started: Boolean
│   └── success: Boolean
├── adminSystemReleasePlan: adminSystemReleasePlanReturn  ‹IAdminSystemReleasePlanReturn›
│   ├── $app: String
│   ├── $buildPath: String
│   ├── $bump: String
│   ├── $notes: String
│   ├── $required: Boolean
│   ├── error: String
│   ├── field: String
│   ├── release: JSON
│   └── success: Boolean
├── adminSystemRuntimeDeploy: adminSystemRuntimeDeployReturn  ‹IAdminSystemRuntimeDeployReturn›
│   ├── error: String
│   ├── field: String
│   ├── started: Boolean
│   └── success: Boolean
├── adminTextBlockCacheSet: adminTextBlockCacheSetReturn  ‹IAdminTextBlockCacheSetReturn›
│   ├── $enabled: Boolean!
│   ├── enabled: Boolean
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminTextBlockCacheWarm: adminTextBlockCacheWarmReturn  ‹IAdminTextBlockCacheWarmReturn›
│   ├── count: Int
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminTextBlockImportJson: adminTextBlockImportJsonReturn  ‹IAdminTextBlockImportJsonReturn›
│   ├── $apply: Boolean
│   ├── $json: String!
│   ├── error: String
│   ├── field: String
│   ├── report: JSON
│   └── success: Boolean
├── adminTextBlockRemove: adminTextBlockRemoveReturn  ‹IAdminTextBlockRemoveReturn›
│   ├── $key: String!
│   ├── error: String
│   ├── field: String
│   ├── removed: Boolean
│   └── success: Boolean
├── adminTextBlockSave: adminTextBlockSaveReturn  ‹IAdminTextBlockSaveReturn›
│   ├── $key: String!
│   ├── $locale: String!
│   ├── $title: String!
│   ├── $type: String!
│   ├── $value: String
│   ├── $visibility: String!
│   ├── block: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── adminUserCreate: adminUserCreateReturn  ‹IAdminUserCreateReturn›
│   ├── $alias: String!
│   ├── $confirmed: Boolean
│   ├── $email: String!
│   ├── $password: String!
│   ├── success: Boolean
│   └── user: JSON
├── adminUserForceDelete: adminUserForceDeleteReturn  ‹IAdminUserForceDeleteReturn›
│   ├── $userId: ID!
│   └── success: Boolean
├── authAdminBan: authAdminBanReturn  ‹IAuthAdminBanReturn›
│   ├── $reason: String
│   ├── $until: String
│   ├── $userId: ID!
│   ├── ban: JSON
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authAdminUnban: authAdminUnbanReturn  ‹IAuthAdminUnbanReturn›
│   ├── $userId: ID!
│   ├── ban: JSON
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authCodeSend: authCodeSendReturn  ‹IAuthCodeSendReturn›
│   ├── $identifier: String!
│   ├── $purpose: String!
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authCodeVerify: authCodeVerifyReturn  ‹IAuthCodeVerifyReturn›
│   ├── $code: String!
│   ├── $device: JSON
│   ├── $identifier: String!
│   ├── $purpose: String!
│   ├── authToken: String
│   ├── banReason: String
│   ├── bannedUntil: String
│   ├── deletionPending: String
│   ├── error: String
│   ├── field: String
│   ├── meta: JSON
│   ├── retryAfter: Int
│   ├── step: String
│   ├── success: Boolean
│   ├── ticket: String
│   └── userId: String
├── authDeleteCancel: authDeleteCancelReturn  ‹IAuthDeleteCancelReturn›
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authDeleteRequest: authDeleteRequestReturn  ‹IAuthDeleteRequestReturn›
│   ├── deleteAt: String
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authEmailChange: authEmailChangeReturn  ‹IAuthEmailChangeReturn›
│   ├── $email: String!
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authEmailConfirm: authEmailConfirmReturn  ‹IAuthEmailConfirmReturn›
│   ├── $code: String!
│   ├── email: String
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authExport: authExportReturn  ‹IAuthExportReturn›
│   ├── data: JSON
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authInviteRenew: authInviteRenewReturn  ‹IAuthInviteRenewReturn›
│   ├── error: String
│   ├── expiresAt: String
│   ├── field: String
│   ├── retryAfter: Int
│   ├── success: Boolean
│   ├── token: String
│   └── uses: Int
├── authPasskeyLogin: authPasskeyLoginReturn  ‹IAuthPasskeyLoginReturn›
│   ├── $challengeId: String!
│   ├── $credential: JSON!
│   ├── $device: JSON
│   ├── authToken: String
│   ├── banReason: String
│   ├── bannedUntil: String
│   ├── deletionPending: String
│   ├── error: String
│   ├── field: String
│   ├── meta: JSON
│   ├── retryAfter: Int
│   ├── step: String
│   ├── success: Boolean
│   ├── ticket: String
│   └── userId: String
├── authPasskeyOptions: authPasskeyOptionsReturn  ‹IAuthPasskeyOptionsReturn›
│   ├── $identifier: String
│   ├── challengeId: String
│   ├── error: String
│   ├── field: String
│   ├── options: JSON
│   ├── retryAfter: Int
│   └── success: Boolean
├── authPasskeyRegister: authPasskeyRegisterReturn  ‹IAuthPasskeyRegisterReturn›
│   ├── $challengeId: String!
│   ├── $credential: JSON!
│   ├── $device: JSON
│   ├── $name: String
│   ├── error: String
│   ├── field: String
│   ├── passkey: JSON
│   ├── passkeys: JSON
│   ├── retryAfter: Int
│   └── success: Boolean
├── authPasskeyRegisterOptions: authPasskeyRegisterOptionsReturn  ‹IAuthPasskeyRegisterOptionsReturn›
│   ├── challengeId: String
│   ├── error: String
│   ├── field: String
│   ├── options: JSON
│   ├── retryAfter: Int
│   └── success: Boolean
├── authPasskeyRemove: authPasskeyRemoveReturn  ‹IAuthPasskeyRemoveReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── passkey: JSON
│   ├── passkeys: JSON
│   ├── retryAfter: Int
│   └── success: Boolean
├── authPasskeyRename: authPasskeyRenameReturn  ‹IAuthPasskeyRenameReturn›
│   ├── $id: ID!
│   ├── $name: String!
│   ├── error: String
│   ├── field: String
│   ├── passkey: JSON
│   ├── passkeys: JSON
│   ├── retryAfter: Int
│   └── success: Boolean
├── authPassword: authPasswordReturn  ‹IAuthPasswordReturn›
│   ├── $device: JSON
│   ├── $identifier: String!
│   ├── $password: String!
│   ├── authToken: String
│   ├── banReason: String
│   ├── bannedUntil: String
│   ├── deletionPending: String
│   ├── error: String
│   ├── field: String
│   ├── meta: JSON
│   ├── retryAfter: Int
│   ├── step: String
│   ├── success: Boolean
│   ├── ticket: String
│   └── userId: String
├── authPasswordSet: authPasswordSetReturn  ‹IAuthPasswordSetReturn›
│   ├── $password: String!
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authRecoveryRenew: authRecoveryRenewReturn  ‹IAuthRecoveryRenewReturn›
│   ├── error: String
│   ├── field: String
│   ├── recoveryCodes: JSON
│   ├── retryAfter: Int
│   └── success: Boolean
├── authRegister: authRegisterReturn  ‹IAuthRegisterReturn›
│   ├── $device: JSON
│   ├── $ticket: String!
│   ├── $values: JSON!
│   ├── authToken: String
│   ├── banReason: String
│   ├── bannedUntil: String
│   ├── deletionPending: String
│   ├── error: String
│   ├── field: String
│   ├── meta: JSON
│   ├── retryAfter: Int
│   ├── step: String
│   ├── success: Boolean
│   ├── ticket: String
│   └── userId: String
├── authReset: authResetReturn  ‹IAuthResetReturn›
│   ├── $device: JSON
│   ├── $password: String!
│   ├── $ticket: String!
│   ├── authToken: String
│   ├── banReason: String
│   ├── bannedUntil: String
│   ├── deletionPending: String
│   ├── error: String
│   ├── field: String
│   ├── meta: JSON
│   ├── retryAfter: Int
│   ├── step: String
│   ├── success: Boolean
│   ├── ticket: String
│   └── userId: String
├── authSessionRevoke: authSessionRevokeReturn  ‹IAuthSessionRevokeReturn›
│   ├── $id: ID!
│   ├── count: Int
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   ├── sessions: JSON
│   └── success: Boolean
├── authSessionRevokeOthers: authSessionRevokeOthersReturn  ‹IAuthSessionRevokeOthersReturn›
│   ├── count: Int
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   ├── sessions: JSON
│   └── success: Boolean
├── authSudo: authSudoReturn  ‹IAuthSudoReturn›
│   ├── $device: JSON
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   ├── success: Boolean
│   └── sudoUntil: String
├── authSudoCodeSend: authSudoCodeSendReturn  ‹IAuthSudoCodeSendReturn›
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authSudoPasskeyOptions: authSudoPasskeyOptionsReturn  ‹IAuthSudoPasskeyOptionsReturn›
│   ├── challengeId: String
│   ├── error: String
│   ├── field: String
│   ├── options: JSON
│   ├── retryAfter: Int
│   └── success: Boolean
├── authTotp: authTotpReturn  ‹IAuthTotpReturn›
│   ├── $code: String!
│   ├── $device: JSON
│   ├── $ticket: String!
│   ├── authToken: String
│   ├── banReason: String
│   ├── bannedUntil: String
│   ├── deletionPending: String
│   ├── error: String
│   ├── field: String
│   ├── meta: JSON
│   ├── retryAfter: Int
│   ├── step: String
│   ├── success: Boolean
│   ├── ticket: String
│   └── userId: String
├── authTotpDisable: authTotpDisableReturn  ‹IAuthTotpDisableReturn›
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   └── success: Boolean
├── authTotpEnable: authTotpEnableReturn  ‹IAuthTotpEnableReturn›
│   ├── $code: String!
│   ├── error: String
│   ├── field: String
│   ├── recoveryCodes: JSON
│   ├── retryAfter: Int
│   └── success: Boolean
├── authTotpSetup: authTotpSetupReturn  ‹IAuthTotpSetupReturn›
│   ├── error: String
│   ├── field: String
│   ├── retryAfter: Int
│   ├── secret: String
│   ├── success: Boolean
│   └── uri: String
├── chatEnd: chatEndReturn  ‹IChatEndReturn›
│   ├── $peerId: ID!
│   └── success: Boolean
├── chatRead: chatReadReturn  ‹IChatReadReturn›
│   ├── $peerId: ID!
│   └── success: Boolean
├── chatSend: chatSendReturn  ‹IChatSendReturn›
│   ├── $clientKey: String
│   ├── $format: String
│   ├── $peerId: ID!
│   ├── $text: String!
│   ├── error: String
│   ├── message: JSON
│   └── success: Boolean
├── chatTyping: chatTypingReturn  ‹IChatTypingReturn›
│   ├── $peerId: ID!
│   └── success: Boolean
├── configAppAuthSet: configAppAuthSetReturn  ‹IConfigAppAuthSetReturn›
│   ├── $allowLoginWithGoogle: Boolean
│   ├── $allowRegister: Boolean
│   ├── allowLoginWithGoogle: Boolean
│   ├── allowRegister: Boolean
│   └── success: Boolean
├── configImport: configImportReturn  ‹IConfigImportReturn›
│   ├── configs: JSON
│   └── success: Boolean
├── configRegistrationRolesSet: configRegistrationRolesSetReturn  ‹IConfigRegistrationRolesSetReturn›
│   ├── $roles: JSON
│   ├── invalid: JSON
│   ├── roles: JSON
│   └── success: Boolean
├── createAuthToken: createAuthTokenReturn  ‹ICreateAuthTokenReturn›
│   ├── $email: String!
│   ├── $password: String!
│   ├── authToken: String
│   └── success: Boolean
├── createDummyUsers: createDummyUsersReturn  ‹ICreateDummyUsersReturn›
│   ├── $count: Int
│   └── success: Boolean
├── DbResourceCreate: dbResourceCreateResult  ‹IDbResourceCreateResult›
│   ├── $alias: String!
│   ├── $records: [JSON!]!
│   ├── requestId: String
│   └── success: Boolean
├── DbResourceDelete: dbResourceDeleteResult  ‹IDbResourceDeleteResult›
│   ├── $alias: String!
│   ├── $ids: [JSON!]!
│   ├── requestId: String
│   └── success: Boolean
├── DbResourceWrite: dbResourceWriteResult  ‹IDbResourceWriteResult›
│   ├── $alias: String!
│   ├── $records: [JSON!]!
│   └── success: Boolean
├── debugClientReport: debugClientReportReturn  ‹IDebugClientReportReturn›
│   ├── $events: JSON!
│   ├── accepted: Int
│   └── success: Boolean
├── debugReportDelete: debugReportDeleteReturn  ‹IDebugReportDeleteReturn›
│   ├── $all: Boolean
│   ├── $ids: JSON
│   ├── deleted: Int
│   ├── error: String
│   └── success: Boolean
├── deleteAllDummyUsers: deleteAllDummyUsersReturn  ‹IDeleteAllDummyUsersReturn›
│   └── success: Boolean
├── deleteMedia: deleteMediaReturn  ‹IDeleteMediaReturn›
│   ├── $id: ID!
│   └── success: Boolean
├── developerTest: developerTestReturn  ‹IDeveloperTestReturn›
│   ├── $delay: Int
│   └── success: Boolean
├── googleAuthAfter: googleAuthAfterReturn  ‹IGoogleAuthAfterReturn›
│   ├── $accessToken: String!
│   ├── $idToken: String!
│   ├── $nonce: String!
│   ├── gapi_exd: String
│   ├── gapi_pxd: String
│   └── success: Boolean
├── linkCreate: linkCreateReturn  ‹ILinkCreateReturn›
│   ├── $json: String!
│   ├── link: String
│   ├── success: Boolean
│   └── token: String
├── linkParse: linkParseReturn  ‹ILinkParseReturn›
│   ├── $token: String!
│   ├── asEmit: Boolean
│   ├── linkId: String
│   ├── params: JSON
│   ├── payload: JSON
│   ├── query: JSON
│   ├── success: Boolean
│   ├── target: String
│   └── view: String
├── musicArtistBanner: musicArtistBannerReturn  ‹IMusicArtistBannerReturn›
│   ├── $bannerFile: [Upload]
│   ├── $remove: Boolean
│   ├── artist: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── musicArtistUpdate: musicArtistUpdateReturn  ‹IMusicArtistUpdateReturn›
│   ├── $bio: String
│   ├── $name: String
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── musicDebugLogCreate: musicDebugLogCreateReturn  ‹IMusicDebugLogCreateReturn›
│   ├── $lines: String!
│   ├── error: String
│   ├── field: String
│   ├── id: String
│   └── success: Boolean
├── musicPlaylistAddTrack: musicPlaylistAddTrackReturn  ‹IMusicPlaylistAddTrackReturn›
│   ├── $id: ID!
│   ├── $trackId: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── musicPlaylistCreate: musicPlaylistCreateReturn  ‹IMusicPlaylistCreateReturn›
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── playlist: JSON
│   ├── success: Boolean
│   └── tracks: JSON
├── musicPlaylistMoveTrack: musicPlaylistMoveTrackReturn  ‹IMusicPlaylistMoveTrackReturn›
│   ├── $id: ID!
│   ├── $to: Int!
│   ├── $trackId: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── musicPlaylistRemove: musicPlaylistRemoveReturn  ‹IMusicPlaylistRemoveReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── musicPlaylistRemoveTrack: musicPlaylistRemoveTrackReturn  ‹IMusicPlaylistRemoveTrackReturn›
│   ├── $id: ID!
│   ├── $trackId: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── musicPlaylistUpdate: musicPlaylistUpdateReturn  ‹IMusicPlaylistUpdateReturn›
│   ├── $id: ID!
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── playlist: JSON
│   ├── success: Boolean
│   └── tracks: JSON
├── musicTrackCreate: musicTrackCreateReturn  ‹IMusicTrackCreateReturn›
│   ├── $audioFile: [Upload]
│   ├── $coverFile: [Upload]
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── progress: Int
│   ├── status: String
│   ├── success: Boolean
│   └── track: JSON
├── musicTrackDelete: musicTrackDeleteReturn  ‹IMusicTrackDeleteReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── musicTrackDownload: musicTrackDownloadReturn  ‹IMusicTrackDownloadReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── success: Boolean
│   └── url: String
├── musicTrackLike: musicTrackLikeReturn  ‹IMusicTrackLikeReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   ├── liked: Boolean
│   ├── likes: Int
│   └── success: Boolean
├── musicTrackListen: musicTrackListenReturn  ‹IMusicTrackListenReturn›
│   ├── $id: ID!
│   ├── $seconds: Int!
│   ├── $session: String!
│   ├── $source: String
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── musicTrackPlay: musicTrackPlayReturn  ‹IMusicTrackPlayReturn›
│   ├── $id: ID!
│   ├── $source: String
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── musicTrackReact: musicTrackReactReturn  ‹IMusicTrackReactReturn›
│   ├── $id: ID!
│   ├── $kind: String!
│   ├── $second: Int!
│   ├── error: String
│   ├── field: String
│   ├── success: Boolean
│   └── total: Int
├── musicTrackUpdate: musicTrackUpdateReturn  ‹IMusicTrackUpdateReturn›
│   ├── $coverFile: [Upload]
│   ├── $id: ID!
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── progress: Int
│   ├── status: String
│   ├── success: Boolean
│   └── track: JSON
├── musicTrackVideo: musicTrackVideoReturn  ‹IMusicTrackVideoReturn›
│   ├── $fadeIn: Float
│   ├── $fadeOut: Float
│   ├── $id: ID!
│   ├── $length: Int
│   ├── $locale: String
│   ├── $preset: String
│   ├── $start: Int
│   ├── error: String
│   ├── field: String
│   ├── progress: Int
│   ├── status: String
│   ├── success: Boolean
│   └── track: JSON
├── myEventsCalendarCreate: myEventsCalendarCreateReturn  ‹IMyEventsCalendarCreateReturn›
│   ├── $values: JSON!
│   ├── calendar: JSON
│   ├── error: String
│   ├── field: String
│   ├── members: JSON
│   └── success: Boolean
├── myEventsCalendarDelete: myEventsCalendarDeleteReturn  ‹IMyEventsCalendarDeleteReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsCalendarUpdate: myEventsCalendarUpdateReturn  ‹IMyEventsCalendarUpdateReturn›
│   ├── $id: ID!
│   ├── $values: JSON!
│   ├── calendar: JSON
│   ├── error: String
│   ├── field: String
│   ├── members: JSON
│   └── success: Boolean
├── myEventsCancelPauseAdd: myEventsCancelPauseAddReturn  ‹IMyEventsCancelPauseAddReturn›
│   ├── $eventId: ID!
│   ├── $from: String!
│   ├── $to: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsCancelPauseRemove: myEventsCancelPauseRemoveReturn  ‹IMyEventsCancelPauseRemoveReturn›
│   ├── $eventId: ID!
│   ├── $pauseId: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsCancelSet: myEventsCancelSetReturn  ‹IMyEventsCancelSetReturn›
│   ├── $cancelled: Boolean!
│   ├── $eventId: ID!
│   ├── $occurrenceStart: String
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsChecklistItemAdd: myEventsChecklistItemAddReturn  ‹IMyEventsChecklistItemAddReturn›
│   ├── $eventId: ID!
│   ├── $occurrenceStart: String
│   ├── $text: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsChecklistItemRemove: myEventsChecklistItemRemoveReturn  ‹IMyEventsChecklistItemRemoveReturn›
│   ├── $eventId: ID!
│   ├── $itemId: String!
│   ├── $occurrenceStart: String
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsChecklistToggle: myEventsChecklistToggleReturn  ‹IMyEventsChecklistToggleReturn›
│   ├── $checked: Boolean!
│   ├── $eventId: ID!
│   ├── $itemId: String!
│   ├── $occurrenceStart: String
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsDutySet: myEventsDutySetReturn  ‹IMyEventsDutySetReturn›
│   ├── $eventId: ID!
│   ├── $occurrenceStart: String
│   ├── $taskId: String!
│   ├── $userId: ID
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsDutyTaskRemove: myEventsDutyTaskRemoveReturn  ‹IMyEventsDutyTaskRemoveReturn›
│   ├── $eventId: ID!
│   ├── $occurrenceStart: String
│   ├── $taskId: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsDutyTaskSave: myEventsDutyTaskSaveReturn  ‹IMyEventsDutyTaskSaveReturn›
│   ├── $eventId: ID!
│   ├── $occurrenceStart: String
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsEventCreate: myEventsEventCreateReturn  ‹IMyEventsEventCreateReturn›
│   ├── $values: JSON!
│   ├── error: String
│   ├── event: JSON
│   ├── field: String
│   └── success: Boolean
├── myEventsEventDelete: myEventsEventDeleteReturn  ‹IMyEventsEventDeleteReturn›
│   ├── $id: ID!
│   ├── $occurrenceStart: String
│   ├── $scope: String
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsEventRestore: myEventsEventRestoreReturn  ‹IMyEventsEventRestoreReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── event: JSON
│   ├── field: String
│   └── success: Boolean
├── myEventsEventRsvp: myEventsEventRsvpReturn  ‹IMyEventsEventRsvpReturn›
│   ├── $id: ID!
│   ├── $rsvp: String!
│   ├── error: String
│   ├── event: JSON
│   ├── field: String
│   └── success: Boolean
├── myEventsEventUpdate: myEventsEventUpdateReturn  ‹IMyEventsEventUpdateReturn›
│   ├── $id: ID!
│   ├── $occurrenceStart: String
│   ├── $scope: String
│   ├── $values: JSON!
│   ├── error: String
│   ├── event: JSON
│   ├── field: String
│   └── success: Boolean
├── myEventsMemberAccept: myEventsMemberAcceptReturn  ‹IMyEventsMemberAcceptReturn›
│   ├── $calendarId: ID!
│   ├── calendar: JSON
│   ├── error: String
│   ├── field: String
│   ├── members: JSON
│   └── success: Boolean
├── myEventsMemberDecline: myEventsMemberDeclineReturn  ‹IMyEventsMemberDeclineReturn›
│   ├── $calendarId: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsMemberInvite: myEventsMemberInviteReturn  ‹IMyEventsMemberInviteReturn›
│   ├── $calendarId: ID!
│   ├── $email: Boolean
│   ├── $role: String
│   ├── $userIds: JSON!
│   ├── error: String
│   ├── field: String
│   ├── members: JSON
│   └── success: Boolean
├── myEventsMemberLeave: myEventsMemberLeaveReturn  ‹IMyEventsMemberLeaveReturn›
│   ├── $calendarId: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsMemberRemove: myEventsMemberRemoveReturn  ‹IMyEventsMemberRemoveReturn›
│   ├── $calendarId: ID!
│   ├── $userId: ID!
│   ├── error: String
│   ├── field: String
│   ├── members: JSON
│   └── success: Boolean
├── myEventsMemberSetRole: myEventsMemberSetRoleReturn  ‹IMyEventsMemberSetRoleReturn›
│   ├── $calendarId: ID!
│   ├── $role: String!
│   ├── $userId: ID!
│   ├── error: String
│   ├── field: String
│   ├── members: JSON
│   └── success: Boolean
├── myEventsShareCreate: myEventsShareCreateReturn  ‹IMyEventsShareCreateReturn›
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── share: JSON
│   └── success: Boolean
├── myEventsShareGuestRemove: myEventsShareGuestRemoveReturn  ‹IMyEventsShareGuestRemoveReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── myEventsSharePublicRsvp: myEventsSharePublicRsvpReturn  ‹IMyEventsSharePublicRsvpReturn›
│   ├── $token: String!
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── key: String
│   └── success: Boolean
├── myEventsShareRevoke: myEventsShareRevokeReturn  ‹IMyEventsShareRevokeReturn›
│   ├── $id: ID!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── resumeCreate: resumeCreateReturn  ‹IResumeCreateReturn›
│   ├── $values: JSON!
│   ├── data: JSON
│   └── success: Boolean
├── resumeDelete: resumeDeleteReturn  ‹IResumeDeleteReturn›
│   ├── $id: String!
│   └── success: Boolean
├── resumeImportJson: resumeImportJsonReturn  ‹IResumeImportJsonReturn›
│   ├── $resume: JSON!
│   ├── data: JSON
│   └── success: Boolean
├── resumeUpdate: resumeUpdateReturn  ‹IResumeUpdateReturn›
│   ├── $id: String!
│   ├── $values: JSON!
│   ├── data: JSON
│   └── success: Boolean
├── resumeUpdateContent: resumeUpdateContentReturn  ‹IResumeUpdateContentReturn›
│   ├── $avatarFile: [Upload]
│   ├── $content: JSON!
│   ├── $id: String!
│   ├── data: JSON
│   └── success: Boolean
├── sendMail: sendMailReturn  ‹ISendMailReturn›
│   ├── $context: sendMailContext  ‹ISendMailContext›
│   │   └── content: String
│   ├── $subject: String
│   ├── $template: String!
│   ├── $to: String!
│   └── sent: Boolean
├── shopAccountAddressRemove: shopAccountAddressRemoveReturn  ‹IShopAccountAddressRemoveReturn›
│   ├── $id: String!
│   ├── addresses: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── shopAccountAddressSave: shopAccountAddressSaveReturn  ‹IShopAccountAddressSaveReturn›
│   ├── $id: String
│   ├── $values: JSON!
│   ├── addresses: JSON
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── shopAccountCartMerge: shopAccountCartMergeReturn  ‹IShopAccountCartMergeReturn›
│   ├── $lines: JSON!
│   ├── error: String
│   ├── field: String
│   ├── lines: JSON
│   └── success: Boolean
├── shopAccountCartSave: shopAccountCartSaveReturn  ‹IShopAccountCartSaveReturn›
│   ├── $lines: JSON!
│   ├── error: String
│   ├── field: String
│   ├── lines: JSON
│   └── success: Boolean
├── shopAccountOrderCancel: shopAccountOrderCancelReturn  ‹IShopAccountOrderCancelReturn›
│   ├── $id: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── shopAccountRequestCancel: shopAccountRequestCancelReturn  ‹IShopAccountRequestCancelReturn›
│   ├── $id: String!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── shopAccountWishlistSet: shopAccountWishlistSetReturn  ‹IShopAccountWishlistSetReturn›
│   ├── $on: Boolean!
│   ├── $slug: String!
│   ├── error: String
│   ├── field: String
│   ├── slugs: JSON
│   └── success: Boolean
├── shopCheckoutSend: shopCheckoutSendReturn  ‹IShopCheckoutSendReturn›
│   ├── $lines: JSON!
│   ├── $shippingId: String
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── sale: JSON
│   └── success: Boolean
├── shopOfferAccept: shopOfferAcceptReturn  ‹IShopOfferAcceptReturn›
│   ├── $agb: Boolean!
│   ├── $token: String!
│   ├── error: String
│   ├── orderNumber: String
│   └── success: Boolean
├── shopOfferDecline: shopOfferDeclineReturn  ‹IShopOfferDeclineReturn›
│   ├── $reason: String
│   ├── $token: String!
│   ├── error: String
│   └── success: Boolean
├── shopRequestFileUpload: shopRequestFileUploadReturn  ‹IShopRequestFileUploadReturn›
│   ├── $files: [Upload]!
│   ├── error: String
│   ├── files: JSON
│   └── success: Boolean
├── shopRequestSend: shopRequestSendReturn  ‹IShopRequestSendReturn›
│   ├── $values: JSON!
│   ├── error: String
│   ├── field: String
│   ├── number: String
│   ├── success: Boolean
│   └── token: String
├── statsTrack: statsTrackReturn  ‹IStatsTrackReturn›
│   ├── $data: JSON!
│   ├── error: String
│   ├── field: String
│   └── success: Boolean
├── storageWrite: storageWriteReturn  ‹IStorageWriteReturn›
│   ├── $data: JSON!
│   ├── $key: String!
│   ├── $merge: Boolean
│   ├── $name: String!
│   ├── $overwrite: Boolean
│   ├── $silent: Boolean
│   └── success: Boolean
├── timelineCommentDelete: timelineCommentDeleteReturn  ‹ITimelineCommentDeleteReturn›
│   ├── $commentId: String!
│   └── success: Boolean
├── timelineCommentWrite: timelineCommentWriteReturn  ‹ITimelineCommentWriteReturn›
│   ├── $comment: String!
│   ├── $entryId: String!
│   ├── comment: timelineComment  ‹ITimelineComment›
│   │   ├── canDelete: Boolean
│   │   ├── comment: String
│   │   ├── createdAt: DateTime
│   │   ├── creator: timelineCommentCreator  ‹ITimelineCommentCreator›
│   │   │   ├── alias: String
│   │   │   ├── avatarUrl: String
│   │   │   └── id: String
│   │   ├── entryId: String
│   │   ├── id: String
│   │   ├── isFirst: Boolean
│   │   ├── isLast: Boolean
│   │   ├── payload: JSON
│   │   ├── state: timelineCommentState  ‹ITimelineCommentState›
│   │   │   ├── busy: Boolean
│   │   │   └── deleted: Boolean
│   │   └── userId: String
│   └── success: Boolean
├── timelineCreateEntry: timelineCreateEntryReturn  ‹ITimelineCreateEntryReturn›
│   ├── $allowComments: Boolean!
│   ├── $anonymize: Boolean!
│   ├── $asPage: Boolean
│   ├── $background: String
│   ├── $chart: JSON
│   ├── $choice: JSON
│   ├── $draft: Boolean!
│   ├── $emotionState: JSON
│   ├── $entry: timelineEntryInput!  ‹ITimelineEntryInput›
│   │   ├── category: timelineCategoryInput!  ‹ITimelineCategoryInput›
│   │   │   ├── label: String
│   │   │   └── value: String
│   │   ├── html: String!
│   │   ├── tags: [String]
│   │   └── title: String
│   ├── $entryType: String!
│   ├── $fileDescriptions: JSON
│   ├── $fileFilters: JSON
│   ├── $files: [Upload]
│   ├── $lifeEvent: JSON
│   ├── $location: timelineLocationInput  ‹ITimelineLocationInput›
│   │   ├── lat: String
│   │   ├── lon: String
│   │   ├── name: String
│   │   └── source: String
│   ├── $pageId: ID
│   ├── $public: Boolean!
│   ├── $search: timelineSearchInput  ‹ITimelineSearchInput›
│   │   ├── description: String!
│   │   └── title: String!
│   ├── $story: JSON
│   ├── $version: String
│   ├── $videoTrim: JSON
│   └── success: Boolean
├── timelineDeleteEntry: timelineDeleteEntryReturn  ‹ITimelineDeleteEntryReturn›
│   ├── $entryId: String!
│   └── success: Boolean
├── timelineEntryViewed: timelineEntryViewedReturn  ‹ITimelineEntryViewedReturn›
│   ├── $entryId: ID!
│   ├── success: Boolean
│   └── viewed: Int
├── timelineFixEntries: timelineFixEntriesReturn  ‹ITimelineFixEntriesReturn›
│   ├── $fixName: String!
│   └── success: Boolean
├── timelinePageCreate: timelinePageCreateReturn  ‹ITimelinePageCreateReturn›
│   ├── $bannerFile: [Upload]
│   ├── $values: JSON!
│   ├── entity: JSON
│   └── success: Boolean
├── timelinePageDelete: timelinePageDeleteReturn  ‹ITimelinePageDeleteReturn›
│   ├── $id: ID!
│   ├── deletedEntries: Int
│   └── success: Boolean
├── timelinePageMember: timelinePageMemberReturn  ‹ITimelinePageMemberReturn›
│   ├── $action: String!
│   ├── $id: ID!
│   ├── $shareToken: String
│   ├── $userId: ID
│   └── success: Boolean
├── timelinePageSave: timelinePageSaveReturn  ‹ITimelinePageSaveReturn›
│   ├── $avatarFile: [Upload]
│   ├── $bannerFile: [Upload]
│   ├── $id: ID!
│   ├── $values: JSON!
│   ├── entity: JSON
│   ├── exists: Boolean
│   └── success: Boolean
├── timelinePageShare: timelinePageShareReturn  ‹ITimelinePageShareReturn›
│   ├── $action: String!
│   ├── $expiresAt: String
│   ├── $id: ID!
│   ├── $mode: String
│   ├── expiresAt: String
│   ├── success: Boolean
│   └── token: String
├── timelinePollVote: timelinePollVoteReturn  ‹ITimelinePollVoteReturn›
│   ├── $entryId: ID!
│   ├── $optionId: String!
│   ├── poll: JSON
│   └── success: Boolean
├── timelineReact: timelineReactReturn  ‹ITimelineReactReturn›
│   ├── $entryId: ID!
│   ├── $value: Int!
│   ├── dislikes: Int
│   ├── likes: Int
│   ├── mine: Int
│   └── success: Boolean
├── timelineUpdateEntry: timelineUpdateEntryReturn  ‹ITimelineUpdateEntryReturn›
│   ├── $entryData: JSON!
│   ├── $entryId: ID!
│   ├── success: Boolean
│   └── updated: JSON
├── timelineUpdateEntryImages: timelineUpdateEntryImagesReturn  ‹ITimelineUpdateEntryImagesReturn›
│   ├── $entryId: ID!
│   ├── $files: [Upload]
│   ├── $images: JSON!
│   ├── images: JSON
│   └── success: Boolean
├── timelineUpdateEntryVideo: timelineUpdateEntryVideoReturn  ‹ITimelineUpdateEntryVideoReturn›
│   ├── $entryId: ID!
│   ├── $files: [Upload]
│   ├── $video: JSON
│   ├── success: Boolean
│   └── video: JSON
├── uploadFile: uploadFileReturn  ‹IUploadFileReturn›
│   ├── $allowedTypes: [String]!
│   ├── $emitAfterUpload: String
│   ├── $file: [Upload]!
│   ├── $immediately: Boolean
│   └── result: uploadResult  ‹IUploadResult›
│       └── uploaded: [uploadResultUploaded]  ‹IUploadResultUploaded›
│           ├── errors: [uploadResultUploadedErrors]  ‹IUploadResultUploadedErrors›
│           │   └── …
│           ├── fileId: String
│           ├── meta: uploadResultUploadedMeta  ‹IUploadResultUploadedMeta›
│           │   └── …
│           └── success: Boolean
├── userConfirm: userConfirmReturn  ‹IUserConfirmReturn›
│   ├── $token: String
│   ├── success: Boolean
│   └── userId: String
├── userCreate: userCreateReturn  ‹IUserCreateReturn›
│   ├── $params: userCreateParams!  ‹IUserCreateParams›
│   │   ├── alias: String!
│   │   ├── email: String!
│   │   └── password: String!
│   ├── success: Boolean
│   └── userId: String
├── userCreateToken: userCreateTokenReturn  ‹IUserCreateTokenReturn›
│   ├── $expiresIn: String
│   ├── $payload: JSON
│   ├── success: Boolean
│   └── token: String
├── userDelete: userDeleteReturn  ‹IUserDeleteReturn›
│   ├── $pwd: String!
│   └── success: Boolean
├── userLogin: userLoginReturn  ‹IUserLoginReturn›
│   ├── $params: userLoginParams!  ‹IUserLoginParams›
│   │   ├── email: String!
│   │   ├── password: String!
│   │   └── userType: String
│   ├── authToken: String
│   ├── meta: userMetaData  ‹IUserMetaData›
│   │   ├── alias: String
│   │   ├── avatarUrl: String
│   │   ├── email: String
│   │   ├── id: String
│   │   ├── lastLogin: DateTime
│   │   ├── role: JSON
│   │   ├── settings: userSettings  ‹IUserSettings›
│   │   │   ├── public: Boolean
│   │   │   ├── searchable: Boolean
│   │   │   ├── showEmail: Boolean
│   │   │   ├── showFullName: Boolean
│   │   │   ├── showLastSeen: Boolean
│   │   │   └── showReadReceipts: Boolean
│   │   ├── superUser: Boolean
│   │   ├── teaserPosition: JSON
│   │   ├── teaserUrl: String
│   │   └── userType: String
│   ├── success: Boolean
│   └── userId: String
├── userNotify: userNotifyReturn  ‹IUserNotifyReturn›
│   ├── $actions: JSON
│   ├── $broadcast: String
│   ├── $component: String
│   ├── $flash: Boolean
│   ├── $message: String!
│   ├── $open: Boolean
│   ├── $removable: Boolean
│   ├── $sourceId: ID
│   ├── $targetId: ID
│   ├── $title: String
│   ├── $translate: Boolean
│   ├── $type: String!
│   └── success: Boolean
├── userNotifyClear: userNotifyClearReturn  ‹IUserNotifyClearReturn›
│   ├── $scope: String
│   ├── state: userNotifyClearReturnState  ‹IUserNotifyClearReturnState›
│   │   ├── hasNew: Boolean
│   │   ├── total: Int
│   │   └── unread: Int
│   └── success: Boolean
├── userNotifyDelete: userNotifyDeleteReturn  ‹IUserNotifyDeleteReturn›
│   ├── $notifyId: String!
│   ├── state: userNotifyDeleteReturnState  ‹IUserNotifyDeleteReturnState›
│   │   ├── hasNew: Boolean
│   │   ├── total: Int
│   │   └── unread: Int
│   └── success: Boolean
├── userNotifySeen: userNotifySeenReturn  ‹IUserNotifySeenReturn›
│   ├── $notifyId: String!
│   ├── state: userNotifySeenReturnState  ‹IUserNotifySeenReturnState›
│   │   ├── hasNew: Boolean
│   │   ├── total: Int
│   │   └── unread: Int
│   └── success: Boolean
├── userNotifySeenAll: userNotifySeenAllReturn  ‹IUserNotifySeenAllReturn›
│   ├── $scope: String
│   ├── state: userNotifySeenAllReturnState  ‹IUserNotifySeenAllReturnState›
│   │   ├── hasNew: Boolean
│   │   ├── total: Int
│   │   └── unread: Int
│   └── success: Boolean
├── userPasswordChange: userPasswordChangeReturn  ‹IUserPasswordChangeReturn›
│   ├── $currentPassword: String!
│   ├── $newPassword: String!
│   ├── $userId: String!
│   └── success: Boolean
├── userPasswordCreate: userPasswordCreateReturn  ‹IUserPasswordCreateReturn›
│   ├── $password: String
│   ├── $token: String
│   └── success: Boolean
├── userPasswordReset: userPasswordResetReturn  ‹IUserPasswordResetReturn›
│   ├── $email: String
│   └── success: Boolean
├── userRelationAccept: userRelationAcceptReturn  ‹IUserRelationAcceptReturn›
│   ├── $id: ID!
│   └── success: Boolean
├── userRelationBlock: userRelationBlockReturn  ‹IUserRelationBlockReturn›
│   ├── $sourceId: ID!
│   ├── $targetId: ID!
│   ├── relation: userRelation  ‹IUserRelation›
│   │   ├── blockedBy: String
│   │   ├── id: String
│   │   ├── relationId: String
│   │   ├── requestBy: String
│   │   ├── sourceId: String
│   │   ├── status: String
│   │   └── targetId: String
│   └── success: Boolean
├── userRelationCancel: userRelationCancelReturn  ‹IUserRelationCancelReturn›
│   ├── $id: ID!
│   ├── relation: userRelation  ‹IUserRelation›
│   │   ├── blockedBy: String
│   │   ├── id: String
│   │   ├── relationId: String
│   │   ├── requestBy: String
│   │   ├── sourceId: String
│   │   ├── status: String
│   │   └── targetId: String
│   ├── relationId: String
│   └── success: Boolean
├── userRelationReject: userRelationRejectReturn  ‹IUserRelationRejectReturn›
│   ├── $id: ID!
│   └── success: Boolean
├── userRelationRequest: userRelationRequestReturn  ‹IUserRelationRequestReturn›
│   ├── $targetId: ID!
│   ├── relation: userRelation  ‹IUserRelation›
│   │   ├── blockedBy: String
│   │   ├── id: String
│   │   ├── relationId: String
│   │   ├── requestBy: String
│   │   ├── sourceId: String
│   │   ├── status: String
│   │   └── targetId: String
│   ├── relationId: String
│   └── success: Boolean
├── userRelationUnblock: userRelationUnblockReturn  ‹IUserRelationUnblockReturn›
│   ├── $sourceId: ID!
│   ├── $targetId: ID!
│   ├── relation: userRelation  ‹IUserRelation›
│   │   ├── blockedBy: String
│   │   ├── id: String
│   │   ├── relationId: String
│   │   ├── requestBy: String
│   │   ├── sourceId: String
│   │   ├── status: String
│   │   └── targetId: String
│   └── success: Boolean
├── userResetTeaser: userResetTeaserReturn  ‹IUserResetTeaserReturn›
│   └── success: Boolean
├── userSetTeaserPosition: userSetTeaserPositionReturn  ‹IUserSetTeaserPositionReturn›
│   ├── $x: Float!
│   ├── $y: Float!
│   └── success: Boolean
├── userTablesAnalysis: userTablesAnalysisReturn  ‹IUserTablesAnalysisReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesCellStyle: userTablesCellStyleReturn  ‹IUserTablesCellStyleReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesColumnAdd: userTablesColumnAddReturn  ‹IUserTablesColumnAddReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesColumnRemove: userTablesColumnRemoveReturn  ‹IUserTablesColumnRemoveReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesColumnUpdate: userTablesColumnUpdateReturn  ‹IUserTablesColumnUpdateReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesCommentAdd: userTablesCommentAddReturn  ‹IUserTablesCommentAddReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesCommentRemove: userTablesCommentRemoveReturn  ‹IUserTablesCommentRemoveReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesCreate: userTablesCreateReturn  ‹IUserTablesCreateReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesDelete: userTablesDeleteReturn  ‹IUserTablesDeleteReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesDuplicate: userTablesDuplicateReturn  ‹IUserTablesDuplicateReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesImageUpload: userTablesImageUploadReturn  ‹IUserTablesImageUploadReturn›
│   ├── $file: [Upload]!
│   ├── error: String
│   ├── success: Boolean
│   └── url: String
├── userTablesMemberRemove: userTablesMemberRemoveReturn  ‹IUserTablesMemberRemoveReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesMemberSet: userTablesMemberSetReturn  ‹IUserTablesMemberSetReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesNotifySet: userTablesNotifySetReturn  ‹IUserTablesNotifySetReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesPresence: userTablesPresenceReturn  ‹IUserTablesPresenceReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRowCreate: userTablesRowCreateReturn  ‹IUserTablesRowCreateReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRowDelete: userTablesRowDeleteReturn  ‹IUserTablesRowDeleteReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRowDeleteMany: userTablesRowDeleteManyReturn  ‹IUserTablesRowDeleteManyReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRowEnabled: userTablesRowEnabledReturn  ‹IUserTablesRowEnabledReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRowUpdate: userTablesRowUpdateReturn  ‹IUserTablesRowUpdateReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRuleAdd: userTablesRuleAddReturn  ‹IUserTablesRuleAddReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesRuleRemove: userTablesRuleRemoveReturn  ‹IUserTablesRuleRemoveReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesSettingsSet: userTablesSettingsSetReturn  ‹IUserTablesSettingsSetReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesShareCreate: userTablesShareCreateReturn  ‹IUserTablesShareCreateReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesSharePublicCreate: userTablesSharePublicCreateReturn  ‹IUserTablesSharePublicCreateReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesSharePublicDelete: userTablesSharePublicDeleteReturn  ‹IUserTablesSharePublicDeleteReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesSharePublicUpdate: userTablesSharePublicUpdateReturn  ‹IUserTablesSharePublicUpdateReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesShareRevoke: userTablesShareRevokeReturn  ‹IUserTablesShareRevokeReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesTrashDiscard: userTablesTrashDiscardReturn  ‹IUserTablesTrashDiscardReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesTrashEmpty: userTablesTrashEmptyReturn  ‹IUserTablesTrashEmptyReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesTrashRestore: userTablesTrashRestoreReturn  ‹IUserTablesTrashRestoreReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userTablesUpdate: userTablesUpdateReturn  ‹IUserTablesUpdateReturn›
│   ├── $input: JSON
│   ├── data: JSON
│   ├── error: String
│   └── success: Boolean
├── userUpdateSettings: userUpdateSettingsReturn  ‹IUserUpdateSettingsReturn›
│   ├── $settings: JSON!
│   └── success: Boolean
├── userUploadAvatar: userUploadAvatarReturn  ‹IUserUploadAvatarReturn›
│   ├── $file: [Upload]!
│   ├── success: Boolean
│   └── url: String
└── userUploadTeaser: userUploadTeaserReturn  ‹IUserUploadTeaserReturn›
    ├── $file: [Upload]!
    ├── success: Boolean
    └── url: String
```

## Inputs

```text
Inputs
├── accountUpdateData  ‹IAccountUpdateData›
│   ├── alias: String!
│   ├── birthday: String
│   ├── description: userDescriptionInput!  ‹IUserDescriptionInput›
│   │   └── html: String!
│   ├── details: userDetailsInput  ‹IUserDetailsInput›
│   │   ├── firstname: String
│   │   └── lastname: String
│   ├── gender: String!
│   ├── id: ID!
│   └── settings: userSettingsInput!  ‹IUserSettingsInput›
│       ├── public: Boolean!
│       ├── searchable: Boolean!
│       ├── showEmail: Boolean!
│       ├── showFullName: Boolean!
│       ├── showLastSeen: Boolean
│       └── showReadReceipts: Boolean
├── currencyParams  ‹ICurrencyParams›
│   ├── amount: Float
│   ├── base: String!
│   └── symbols: String
├── dbFilter  ‹IDbFilter›
│   ├── field: String!
│   ├── type: dbFilter_enum!  (equals | like)  ‹DbFilterEnum›
│   └── value: String!
├── dbOrder  ‹IDbOrder›
│   ├── field: String!
│   └── type: dbOrder_enum!  (asc | desc)  ‹DbOrderEnum›
├── dbPagination  ‹IDbPagination›
│   ├── limit: Int!
│   └── offset: Int!
├── dbQueryOptions  ‹IDbQueryOptions›
│   ├── filter: [dbFilter]  ‹IDbFilter›
│   │   ├── field: String!
│   │   ├── type: dbFilter_enum!  (equals | like)  ‹DbFilterEnum›
│   │   └── value: String!
│   ├── limit: Int
│   ├── offset: Int
│   └── order: [dbOrder]  ‹IDbOrder›
│       ├── field: String!
│       └── type: dbOrder_enum!  (asc | desc)  ‹DbOrderEnum›
├── findOptions  ‹IFindOptions›
│   ├── orderBy: JSON
│   ├── pagination: pagination  ‹IPagination›
│   │   ├── limit: Int
│   │   └── offset: Int
│   ├── select: JSON
│   └── where: JSON
├── pagination  ‹IPagination›
│   ├── limit: Int
│   └── offset: Int
├── searchOptions  ‹ISearchOptions›
│   ├── limit: Int!
│   └── page: Int!
├── sendMailContext  ‹ISendMailContext›
│   └── content: String
├── timelineCategoryInput  ‹ITimelineCategoryInput›
│   ├── label: String
│   └── value: String
├── timelineEntryInput  ‹ITimelineEntryInput›
│   ├── category: timelineCategoryInput!  ‹ITimelineCategoryInput›
│   │   ├── label: String
│   │   └── value: String
│   ├── html: String!
│   ├── tags: [String]
│   └── title: String
├── timelineListingOptions  ‹ITimelineListingOptions›
│   ├── categories: [String]
│   ├── category: String
│   ├── entryId: String
│   ├── listingId: ID!
│   ├── listingType: String
│   ├── page: Int!
│   ├── pageId: String
│   ├── postId: String
│   ├── search: String
│   ├── shareToken: String
│   ├── type: [String]
│   └── userId: ID
├── timelineLoadEntryOptions  ‹ITimelineLoadEntryOptions›
│   ├── entryId: String
│   └── shareToken: String
├── timelineLocationInput  ‹ITimelineLocationInput›
│   ├── lat: String
│   ├── lon: String
│   ├── name: String
│   └── source: String
├── timelineSearchInput  ‹ITimelineSearchInput›
│   ├── description: String!
│   └── title: String!
├── userCreateParams  ‹IUserCreateParams›
│   ├── alias: String!
│   ├── email: String!
│   └── password: String!
├── userDescriptionInput  ‹IUserDescriptionInput›
│   └── html: String!
├── userDetailsInput  ‹IUserDetailsInput›
│   ├── firstname: String
│   └── lastname: String
├── userLoginParams  ‹IUserLoginParams›
│   ├── email: String!
│   ├── password: String!
│   └── userType: String
└── userSettingsInput  ‹IUserSettingsInput›
    ├── public: Boolean!
    ├── searchable: Boolean!
    ├── showEmail: Boolean!
    ├── showFullName: Boolean!
    ├── showLastSeen: Boolean
    └── showReadReceipts: Boolean
```

## Typen-Index

| GraphQL                                   | Art    | TypeScript                                 | Datei        | Beschreibung                                                                     |
| ----------------------------------------- | ------ | ------------------------------------------ | ------------ | -------------------------------------------------------------------------------- |
| `accountSelfDeleteReturn`                 | Object | `IAccountSelfDeleteReturn`                 | `objects.ts` |                                                                                  |
| `accountSelfLoad`                         | Object | `IAccountSelfLoad`                         | `objects.ts` |                                                                                  |
| `accountSelfUpdateReturn`                 | Object | `IAccountSelfUpdateReturn`                 | `objects.ts` |                                                                                  |
| `accountSelfUpdateSettingsReturn`         | Object | `IAccountSelfUpdateSettingsReturn`         | `objects.ts` |                                                                                  |
| `accountUpdateData`                       | Input  | `IAccountUpdateData`                       | `inputs.ts`  |                                                                                  |
| `adminAddRoleReturn`                      | Object | `IAdminAddRoleReturn`                      | `objects.ts` |                                                                                  |
| `adminAddUserRoleReturn`                  | Object | `IAdminAddUserRoleReturn`                  | `objects.ts` |                                                                                  |
| `adminAdminDeleteReturn`                  | Object | `IAdminAdminDeleteReturn`                  | `objects.ts` |                                                                                  |
| `adminAdminListReturn`                    | Object | `IAdminAdminListReturn`                    | `objects.ts` |                                                                                  |
| `adminBrandGetReturn`                     | Object | `IAdminBrandGetReturn`                     | `objects.ts` |                                                                                  |
| `adminBrandInstanceCreateReturn`          | Object | `IAdminBrandInstanceCreateReturn`          | `objects.ts` |                                                                                  |
| `adminBrandInstanceRemoveReturn`          | Object | `IAdminBrandInstanceRemoveReturn`          | `objects.ts` |                                                                                  |
| `adminBrandInstancesReturn`               | Object | `IAdminBrandInstancesReturn`               | `objects.ts` |                                                                                  |
| `adminBrandLogoUploadReturn`              | Object | `IAdminBrandLogoUploadReturn`              | `objects.ts` |                                                                                  |
| `adminBrandSaveReturn`                    | Object | `IAdminBrandSaveReturn`                    | `objects.ts` |                                                                                  |
| `adminCronListReturn`                     | Object | `IAdminCronListReturn`                     | `objects.ts` |                                                                                  |
| `adminCronRunReturn`                      | Object | `IAdminCronRunReturn`                      | `objects.ts` |                                                                                  |
| `adminCronRunsReturn`                     | Object | `IAdminCronRunsReturn`                     | `objects.ts` |                                                                                  |
| `adminDbUsageEntitiesReturn`              | Object | `IAdminDbUsageEntitiesReturn`              | `objects.ts` |                                                                                  |
| `adminDbUsageReportReturn`                | Object | `IAdminDbUsageReportReturn`                | `objects.ts` |                                                                                  |
| `adminDocumentTemplateCheckJsxReturn`     | Object | `IAdminDocumentTemplateCheckJsxReturn`     | `objects.ts` |                                                                                  |
| `adminDocumentTemplateGetReturn`          | Object | `IAdminDocumentTemplateGetReturn`          | `objects.ts` |                                                                                  |
| `adminDocumentTemplateListReturn`         | Object | `IAdminDocumentTemplateListReturn`         | `objects.ts` |                                                                                  |
| `adminDocumentTemplatePreviewReturn`      | Object | `IAdminDocumentTemplatePreviewReturn`      | `objects.ts` |                                                                                  |
| `adminDocumentTemplateResetReturn`        | Object | `IAdminDocumentTemplateResetReturn`        | `objects.ts` |                                                                                  |
| `adminDocumentTemplateSaveJsxReturn`      | Object | `IAdminDocumentTemplateSaveJsxReturn`      | `objects.ts` |                                                                                  |
| `adminDocumentTemplateSaveSettingsReturn` | Object | `IAdminDocumentTemplateSaveSettingsReturn` | `objects.ts` |                                                                                  |
| `adminFlowAdminsReturn`                   | Object | `IAdminFlowAdminsReturn`                   | `objects.ts` |                                                                                  |
| `adminFlowDeleteReturn`                   | Object | `IAdminFlowDeleteReturn`                   | `objects.ts` |                                                                                  |
| `adminFlowGetReturn`                      | Object | `IAdminFlowGetReturn`                      | `objects.ts` |                                                                                  |
| `adminFlowListReturn`                     | Object | `IAdminFlowListReturn`                     | `objects.ts` |                                                                                  |
| `adminFlowLogsReturn`                     | Object | `IAdminFlowLogsReturn`                     | `objects.ts` |                                                                                  |
| `adminFlowSaveReturn`                     | Object | `IAdminFlowSaveReturn`                     | `objects.ts` |                                                                                  |
| `adminFlowTriggersReturn`                 | Object | `IAdminFlowTriggersReturn`                 | `objects.ts` |                                                                                  |
| `adminLegalPageListReturn`                | Object | `IAdminLegalPageListReturn`                | `objects.ts` |                                                                                  |
| `adminLegalPageRemoveReturn`              | Object | `IAdminLegalPageRemoveReturn`              | `objects.ts` |                                                                                  |
| `adminLegalPageSaveReturn`                | Object | `IAdminLegalPageSaveReturn`                | `objects.ts` |                                                                                  |
| `adminLegalPageSetActiveReturn`           | Object | `IAdminLegalPageSetActiveReturn`           | `objects.ts` |                                                                                  |
| `adminLocaleCreateReturn`                 | Object | `IAdminLocaleCreateReturn`                 | `objects.ts` |                                                                                  |
| `adminLocaleListReturn`                   | Object | `IAdminLocaleListReturn`                   | `objects.ts` |                                                                                  |
| `adminLocaleRemoveReturn`                 | Object | `IAdminLocaleRemoveReturn`                 | `objects.ts` |                                                                                  |
| `adminLocaleSetActiveReturn`              | Object | `IAdminLocaleSetActiveReturn`              | `objects.ts` |                                                                                  |
| `adminLocaleSetTimezoneReturn`            | Object | `IAdminLocaleSetTimezoneReturn`            | `objects.ts` |                                                                                  |
| `adminMailSettingsGetReturn`              | Object | `IAdminMailSettingsGetReturn`              | `objects.ts` |                                                                                  |
| `adminMailSettingsSaveReturn`             | Object | `IAdminMailSettingsSaveReturn`             | `objects.ts` |                                                                                  |
| `adminMailSettingsSmtpCheckReturn`        | Object | `IAdminMailSettingsSmtpCheckReturn`        | `objects.ts` |                                                                                  |
| `adminMailSettingsTestReturn`             | Object | `IAdminMailSettingsTestReturn`             | `objects.ts` |                                                                                  |
| `adminMailTemplateCheckJsxReturn`         | Object | `IAdminMailTemplateCheckJsxReturn`         | `objects.ts` |                                                                                  |
| `adminMailTemplateGetReturn`              | Object | `IAdminMailTemplateGetReturn`              | `objects.ts` |                                                                                  |
| `adminMailTemplateListReturn`             | Object | `IAdminMailTemplateListReturn`             | `objects.ts` |                                                                                  |
| `adminMailTemplatePreviewJsxReturn`       | Object | `IAdminMailTemplatePreviewJsxReturn`       | `objects.ts` |                                                                                  |
| `adminMailTemplateResetReturn`            | Object | `IAdminMailTemplateResetReturn`            | `objects.ts` |                                                                                  |
| `adminMailTemplateSaveJsxReturn`          | Object | `IAdminMailTemplateSaveJsxReturn`          | `objects.ts` |                                                                                  |
| `adminMailTemplateSubjectReturn`          | Object | `IAdminMailTemplateSubjectReturn`          | `objects.ts` |                                                                                  |
| `adminMailTemplateTestJsxReturn`          | Object | `IAdminMailTemplateTestJsxReturn`          | `objects.ts` |                                                                                  |
| `adminMinecraftBackupLinkReturn`          | Object | `IAdminMinecraftBackupLinkReturn`          | `objects.ts` |                                                                                  |
| `adminMinecraftBackupReturn`              | Object | `IAdminMinecraftBackupReturn`              | `objects.ts` |                                                                                  |
| `adminMinecraftBackupSettingsReturn`      | Object | `IAdminMinecraftBackupSettingsReturn`      | `objects.ts` |                                                                                  |
| `adminMinecraftBackupSettingsSaveReturn`  | Object | `IAdminMinecraftBackupSettingsSaveReturn`  | `objects.ts` |                                                                                  |
| `adminMinecraftBackupsReturn`             | Object | `IAdminMinecraftBackupsReturn`             | `objects.ts` |                                                                                  |
| `adminMinecraftBdsInstallReturn`          | Object | `IAdminMinecraftBdsInstallReturn`          | `objects.ts` |                                                                                  |
| `adminMinecraftBdsStatusReturn`           | Object | `IAdminMinecraftBdsStatusReturn`           | `objects.ts` |                                                                                  |
| `adminMinecraftBlockPassReturn`           | Object | `IAdminMinecraftBlockPassReturn`           | `objects.ts` |                                                                                  |
| `adminMinecraftBroadcastReturn`           | Object | `IAdminMinecraftBroadcastReturn`           | `objects.ts` |                                                                                  |
| `adminMinecraftConsoleHistoryReturn`      | Object | `IAdminMinecraftConsoleHistoryReturn`      | `objects.ts` |                                                                                  |
| `adminMinecraftCreatePassReturn`          | Object | `IAdminMinecraftCreatePassReturn`          | `objects.ts` |                                                                                  |
| `adminMinecraftCreateServerReturn`        | Object | `IAdminMinecraftCreateServerReturn`        | `objects.ts` |                                                                                  |
| `adminMinecraftDeleteBackupReturn`        | Object | `IAdminMinecraftDeleteBackupReturn`        | `objects.ts` |                                                                                  |
| `adminMinecraftDeletePassReturn`          | Object | `IAdminMinecraftDeletePassReturn`          | `objects.ts` |                                                                                  |
| `adminMinecraftDeleteServerReturn`        | Object | `IAdminMinecraftDeleteServerReturn`        | `objects.ts` |                                                                                  |
| `adminMinecraftGameruleListReturn`        | Object | `IAdminMinecraftGameruleListReturn`        | `objects.ts` |                                                                                  |
| `adminMinecraftGameruleSetReturn`         | Object | `IAdminMinecraftGameruleSetReturn`         | `objects.ts` |                                                                                  |
| `adminMinecraftKickPlayerReturn`          | Object | `IAdminMinecraftKickPlayerReturn`          | `objects.ts` |                                                                                  |
| `adminMinecraftMessagePlayerReturn`       | Object | `IAdminMinecraftMessagePlayerReturn`       | `objects.ts` |                                                                                  |
| `adminMinecraftPassesReturn`              | Object | `IAdminMinecraftPassesReturn`              | `objects.ts` |                                                                                  |
| `adminMinecraftPlayersReturn`             | Object | `IAdminMinecraftPlayersReturn`             | `objects.ts` |                                                                                  |
| `adminMinecraftQuestAdvanceReturn`        | Object | `IAdminMinecraftQuestAdvanceReturn`        | `objects.ts` |                                                                                  |
| `adminMinecraftQuestDeleteReturn`         | Object | `IAdminMinecraftQuestDeleteReturn`         | `objects.ts` |                                                                                  |
| `adminMinecraftQuestListReturn`           | Object | `IAdminMinecraftQuestListReturn`           | `objects.ts` |                                                                                  |
| `adminMinecraftQuestProgressReturn`       | Object | `IAdminMinecraftQuestProgressReturn`       | `objects.ts` |                                                                                  |
| `adminMinecraftQuestSaveReturn`           | Object | `IAdminMinecraftQuestSaveReturn`           | `objects.ts` |                                                                                  |
| `adminMinecraftQuestSetStatusReturn`      | Object | `IAdminMinecraftQuestSetStatusReturn`      | `objects.ts` |                                                                                  |
| `adminMinecraftRestartReturn`             | Object | `IAdminMinecraftRestartReturn`             | `objects.ts` |                                                                                  |
| `adminMinecraftRestoreBackupReturn`       | Object | `IAdminMinecraftRestoreBackupReturn`       | `objects.ts` |                                                                                  |
| `adminMinecraftSendCommandReturn`         | Object | `IAdminMinecraftSendCommandReturn`         | `objects.ts` |                                                                                  |
| `adminMinecraftServersReturn`             | Object | `IAdminMinecraftServersReturn`             | `objects.ts` |                                                                                  |
| `adminMinecraftSetPassWindowReturn`       | Object | `IAdminMinecraftSetPassWindowReturn`       | `objects.ts` |                                                                                  |
| `adminMinecraftSetServerPortReturn`       | Object | `IAdminMinecraftSetServerPortReturn`       | `objects.ts` |                                                                                  |
| `adminMinecraftStartReturn`               | Object | `IAdminMinecraftStartReturn`               | `objects.ts` |                                                                                  |
| `adminMinecraftStatusReturn`              | Object | `IAdminMinecraftStatusReturn`              | `objects.ts` |                                                                                  |
| `adminMinecraftStopReturn`                | Object | `IAdminMinecraftStopReturn`                | `objects.ts` |                                                                                  |
| `adminMinecraftTimeSetReturn`             | Object | `IAdminMinecraftTimeSetReturn`             | `objects.ts` |                                                                                  |
| `adminMinecraftUpdateServerReturn`        | Object | `IAdminMinecraftUpdateServerReturn`        | `objects.ts` |                                                                                  |
| `adminMinecraftWorldGetReturn`            | Object | `IAdminMinecraftWorldGetReturn`            | `objects.ts` |                                                                                  |
| `adminMinecraftWorldSaveReturn`           | Object | `IAdminMinecraftWorldSaveReturn`           | `objects.ts` |                                                                                  |
| `adminMonitorAlertsReturn`                | Object | `IAdminMonitorAlertsReturn`                | `objects.ts` |                                                                                  |
| `adminMonitorAppReturn`                   | Object | `IAdminMonitorAppReturn`                   | `objects.ts` |                                                                                  |
| `adminMonitorHistoryReturn`               | Object | `IAdminMonitorHistoryReturn`               | `objects.ts` |                                                                                  |
| `adminMonitorKillReturn`                  | Object | `IAdminMonitorKillReturn`                  | `objects.ts` |                                                                                  |
| `adminMonitorSnapshotReturn`              | Object | `IAdminMonitorSnapshotReturn`              | `objects.ts` |                                                                                  |
| `adminMonitorThresholdsSaveReturn`        | Object | `IAdminMonitorThresholdsSaveReturn`        | `objects.ts` |                                                                                  |
| `adminPageCreateReturn`                   | Object | `IAdminPageCreateReturn`                   | `objects.ts` |                                                                                  |
| `adminPageDeleteReturn`                   | Object | `IAdminPageDeleteReturn`                   | `objects.ts` |                                                                                  |
| `adminPageFileUploadReturn`               | Object | `IAdminPageFileUploadReturn`               | `objects.ts` |                                                                                  |
| `adminPageGetReturn`                      | Object | `IAdminPageGetReturn`                      | `objects.ts` |                                                                                  |
| `adminPageImageDiscardReturn`             | Object | `IAdminPageImageDiscardReturn`             | `objects.ts` |                                                                                  |
| `adminPageImageKeepReturn`                | Object | `IAdminPageImageKeepReturn`                | `objects.ts` |                                                                                  |
| `adminPageImageUploadReturn`              | Object | `IAdminPageImageUploadReturn`              | `objects.ts` |                                                                                  |
| `adminPageListReturn`                     | Object | `IAdminPageListReturn`                     | `objects.ts` |                                                                                  |
| `adminPageUpdateReturn`                   | Object | `IAdminPageUpdateReturn`                   | `objects.ts` |                                                                                  |
| `adminPluginAdoptReturn`                  | Object | `IAdminPluginAdoptReturn`                  | `objects.ts` |                                                                                  |
| `adminPluginBuildDevReturn`               | Object | `IAdminPluginBuildDevReturn`               | `objects.ts` |                                                                                  |
| `adminPluginConfigGetReturn`              | Object | `IAdminPluginConfigGetReturn`              | `objects.ts` |                                                                                  |
| `adminPluginConfigSetReturn`              | Object | `IAdminPluginConfigSetReturn`              | `objects.ts` |                                                                                  |
| `adminPluginCreateDraftReturn`            | Object | `IAdminPluginCreateDraftReturn`            | `objects.ts` |                                                                                  |
| `adminPluginDeployDevReturn`              | Object | `IAdminPluginDeployDevReturn`              | `objects.ts` |                                                                                  |
| `adminPluginDownloadReturn`               | Object | `IAdminPluginDownloadReturn`               | `objects.ts` |                                                                                  |
| `adminPluginFileReadReturn`               | Object | `IAdminPluginFileReadReturn`               | `objects.ts` |                                                                                  |
| `adminPluginFilesReturn`                  | Object | `IAdminPluginFilesReturn`                  | `objects.ts` |                                                                                  |
| `adminPluginFileWriteReturn`              | Object | `IAdminPluginFileWriteReturn`              | `objects.ts` |                                                                                  |
| `adminPluginInstallDevReturn`             | Object | `IAdminPluginInstallDevReturn`             | `objects.ts` |                                                                                  |
| `adminPluginListReturn`                   | Object | `IAdminPluginListReturn`                   | `objects.ts` |                                                                                  |
| `adminPluginPurgeDataReturn`              | Object | `IAdminPluginPurgeDataReturn`              | `objects.ts` |                                                                                  |
| `adminPluginReleaseDeleteReturn`          | Object | `IAdminPluginReleaseDeleteReturn`          | `objects.ts` |                                                                                  |
| `adminPluginReleasesReturn`               | Object | `IAdminPluginReleasesReturn`               | `objects.ts` |                                                                                  |
| `adminPluginRemoveReturn`                 | Object | `IAdminPluginRemoveReturn`                 | `objects.ts` |                                                                                  |
| `adminPluginRemoveUnknownReturn`          | Object | `IAdminPluginRemoveUnknownReturn`          | `objects.ts` |                                                                                  |
| `adminPluginSetScopeReturn`               | Object | `IAdminPluginSetScopeReturn`               | `objects.ts` |                                                                                  |
| `adminPluginSetStatusReturn`              | Object | `IAdminPluginSetStatusReturn`              | `objects.ts` |                                                                                  |
| `adminPluginTablesReturn`                 | Object | `IAdminPluginTablesReturn`                 | `objects.ts` |                                                                                  |
| `adminPluginUnknownReturn`                | Object | `IAdminPluginUnknownReturn`                | `objects.ts` |                                                                                  |
| `adminPluginUploadReturn`                 | Object | `IAdminPluginUploadReturn`                 | `objects.ts` |                                                                                  |
| `adminRoleAddReturn`                      | Object | `IAdminRoleAddReturn`                      | `objects.ts` |                                                                                  |
| `adminRoleListReturn`                     | Object | `IAdminRoleListReturn`                     | `objects.ts` |                                                                                  |
| `adminRoleUpdateReturn`                   | Object | `IAdminRoleUpdateReturn`                   | `objects.ts` |                                                                                  |
| `adminSeoOverviewReturn`                  | Object | `IAdminSeoOverviewReturn`                  | `objects.ts` |                                                                                  |
| `adminSeoRouteDeleteReturn`               | Object | `IAdminSeoRouteDeleteReturn`               | `objects.ts` |                                                                                  |
| `adminSeoRouteSaveReturn`                 | Object | `IAdminSeoRouteSaveReturn`                 | `objects.ts` |                                                                                  |
| `adminSeoSettingsSaveReturn`              | Object | `IAdminSeoSettingsSaveReturn`              | `objects.ts` |                                                                                  |
| `adminSeoSitemapReturn`                   | Object | `IAdminSeoSitemapReturn`                   | `objects.ts` |                                                                                  |
| `adminShopCategoryDeleteReturn`           | Object | `IAdminShopCategoryDeleteReturn`           | `objects.ts` |                                                                                  |
| `adminShopCategoryListReturn`             | Object | `IAdminShopCategoryListReturn`             | `objects.ts` |                                                                                  |
| `adminShopCategoryMoveReturn`             | Object | `IAdminShopCategoryMoveReturn`             | `objects.ts` |                                                                                  |
| `adminShopCategoryPlaceReturn`            | Object | `IAdminShopCategoryPlaceReturn`            | `objects.ts` |                                                                                  |
| `adminShopCategorySaveReturn`             | Object | `IAdminShopCategorySaveReturn`             | `objects.ts` |                                                                                  |
| `adminShopChannelDeleteReturn`            | Object | `IAdminShopChannelDeleteReturn`            | `objects.ts` |                                                                                  |
| `adminShopChannelListReturn`              | Object | `IAdminShopChannelListReturn`              | `objects.ts` |                                                                                  |
| `adminShopChannelSaveReturn`              | Object | `IAdminShopChannelSaveReturn`              | `objects.ts` |                                                                                  |
| `adminShopCheckoutListReturn`             | Object | `IAdminShopCheckoutListReturn`             | `objects.ts` |                                                                                  |
| `adminShopCheckoutPaymentSaveReturn`      | Object | `IAdminShopCheckoutPaymentSaveReturn`      | `objects.ts` |                                                                                  |
| `adminShopCheckoutShippingSaveReturn`     | Object | `IAdminShopCheckoutShippingSaveReturn`     | `objects.ts` |                                                                                  |
| `adminShopCustomerGetReturn`              | Object | `IAdminShopCustomerGetReturn`              | `objects.ts` |                                                                                  |
| `adminShopCustomerListReturn`             | Object | `IAdminShopCustomerListReturn`             | `objects.ts` |                                                                                  |
| `adminShopCustomerSaveReturn`             | Object | `IAdminShopCustomerSaveReturn`             | `objects.ts` |                                                                                  |
| `adminShopDashboardGetReturn`             | Object | `IAdminShopDashboardGetReturn`             | `objects.ts` |                                                                                  |
| `adminShopFieldDeleteReturn`              | Object | `IAdminShopFieldDeleteReturn`              | `objects.ts` |                                                                                  |
| `adminShopFieldListReturn`                | Object | `IAdminShopFieldListReturn`                | `objects.ts` |                                                                                  |
| `adminShopFieldSaveReturn`                | Object | `IAdminShopFieldSaveReturn`                | `objects.ts` |                                                                                  |
| `adminShopFolderRemoveReturn`             | Object | `IAdminShopFolderRemoveReturn`             | `objects.ts` |                                                                                  |
| `adminShopFolderSaveReturn`               | Object | `IAdminShopFolderSaveReturn`               | `objects.ts` |                                                                                  |
| `adminShopImageDiscardReturn`             | Object | `IAdminShopImageDiscardReturn`             | `objects.ts` |                                                                                  |
| `adminShopImageUploadReturn`              | Object | `IAdminShopImageUploadReturn`              | `objects.ts` |                                                                                  |
| `adminShopItemBulkReturn`                 | Object | `IAdminShopItemBulkReturn`                 | `objects.ts` |                                                                                  |
| `adminShopItemDeleteReturn`               | Object | `IAdminShopItemDeleteReturn`               | `objects.ts` |                                                                                  |
| `adminShopItemDuplicateReturn`            | Object | `IAdminShopItemDuplicateReturn`            | `objects.ts` |                                                                                  |
| `adminShopItemGetReturn`                  | Object | `IAdminShopItemGetReturn`                  | `objects.ts` |                                                                                  |
| `adminShopItemListReturn`                 | Object | `IAdminShopItemListReturn`                 | `objects.ts` |                                                                                  |
| `adminShopItemSaveReturn`                 | Object | `IAdminShopItemSaveReturn`                 | `objects.ts` |                                                                                  |
| `adminShopItemVariantListReturn`          | Object | `IAdminShopItemVariantListReturn`          | `objects.ts` |                                                                                  |
| `adminShopItemVariantSaveReturn`          | Object | `IAdminShopItemVariantSaveReturn`          | `objects.ts` |                                                                                  |
| `adminShopItemVariantUpdateReturn`        | Object | `IAdminShopItemVariantUpdateReturn`        | `objects.ts` |                                                                                  |
| `adminShopLayoutDiscardReturn`            | Object | `IAdminShopLayoutDiscardReturn`            | `objects.ts` |                                                                                  |
| `adminShopLayoutGetReturn`                | Object | `IAdminShopLayoutGetReturn`                | `objects.ts` |                                                                                  |
| `adminShopLayoutPublishReturn`            | Object | `IAdminShopLayoutPublishReturn`            | `objects.ts` |                                                                                  |
| `adminShopLayoutSaveReturn`               | Object | `IAdminShopLayoutSaveReturn`               | `objects.ts` |                                                                                  |
| `adminShopLibraryCopyReturn`              | Object | `IAdminShopLibraryCopyReturn`              | `objects.ts` |                                                                                  |
| `adminShopLibraryListReturn`              | Object | `IAdminShopLibraryListReturn`              | `objects.ts` |                                                                                  |
| `adminShopLibraryRemoveReturn`            | Object | `IAdminShopLibraryRemoveReturn`            | `objects.ts` |                                                                                  |
| `adminShopLibrarySaveReturn`              | Object | `IAdminShopLibrarySaveReturn`              | `objects.ts` |                                                                                  |
| `adminShopLibraryUploadReturn`            | Object | `IAdminShopLibraryUploadReturn`            | `objects.ts` |                                                                                  |
| `adminShopNumberSaveReturn`               | Object | `IAdminShopNumberSaveReturn`               | `objects.ts` |                                                                                  |
| `adminShopOfferGetReturn`                 | Object | `IAdminShopOfferGetReturn`                 | `objects.ts` |                                                                                  |
| `adminShopOfferOrdersReturn`              | Object | `IAdminShopOfferOrdersReturn`              | `objects.ts` |                                                                                  |
| `adminShopOfferOrderStatusReturn`         | Object | `IAdminShopOfferOrderStatusReturn`         | `objects.ts` |                                                                                  |
| `adminShopOfferPaymentReturn`             | Object | `IAdminShopOfferPaymentReturn`             | `objects.ts` |                                                                                  |
| `adminShopOfferSaveReturn`                | Object | `IAdminShopOfferSaveReturn`                | `objects.ts` |                                                                                  |
| `adminShopOfferSendReturn`                | Object | `IAdminShopOfferSendReturn`                | `objects.ts` |                                                                                  |
| `adminShopOfferWithdrawReturn`            | Object | `IAdminShopOfferWithdrawReturn`            | `objects.ts` |                                                                                  |
| `adminShopOverviewReturn`                 | Object | `IAdminShopOverviewReturn`                 | `objects.ts` |                                                                                  |
| `adminShopPageIndexingReturn`             | Object | `IAdminShopPageIndexingReturn`             | `objects.ts` |                                                                                  |
| `adminShopPageListReturn`                 | Object | `IAdminShopPageListReturn`                 | `objects.ts` |                                                                                  |
| `adminShopPageSaveReturn`                 | Object | `IAdminShopPageSaveReturn`                 | `objects.ts` |                                                                                  |
| `adminShopReferenceDeleteReturn`          | Object | `IAdminShopReferenceDeleteReturn`          | `objects.ts` |                                                                                  |
| `adminShopReferenceListReturn`            | Object | `IAdminShopReferenceListReturn`            | `objects.ts` |                                                                                  |
| `adminShopReferenceMoveReturn`            | Object | `IAdminShopReferenceMoveReturn`            | `objects.ts` |                                                                                  |
| `adminShopReferenceSaveReturn`            | Object | `IAdminShopReferenceSaveReturn`            | `objects.ts` |                                                                                  |
| `adminShopRequestDeleteReturn`            | Object | `IAdminShopRequestDeleteReturn`            | `objects.ts` |                                                                                  |
| `adminShopRequestFileLinkReturn`          | Object | `IAdminShopRequestFileLinkReturn`          | `objects.ts` |                                                                                  |
| `adminShopRequestGetReturn`               | Object | `IAdminShopRequestGetReturn`               | `objects.ts` |                                                                                  |
| `adminShopRequestListReturn`              | Object | `IAdminShopRequestListReturn`              | `objects.ts` |                                                                                  |
| `adminShopRequestNotifyGetReturn`         | Object | `IAdminShopRequestNotifyGetReturn`         | `objects.ts` |                                                                                  |
| `adminShopRequestNotifySaveReturn`        | Object | `IAdminShopRequestNotifySaveReturn`        | `objects.ts` |                                                                                  |
| `adminShopRequestStatusReturn`            | Object | `IAdminShopRequestStatusReturn`            | `objects.ts` |                                                                                  |
| `adminShopSaleInvoiceReturn`              | Object | `IAdminShopSaleInvoiceReturn`              | `objects.ts` |                                                                                  |
| `adminShopSaleListReturn`                 | Object | `IAdminShopSaleListReturn`                 | `objects.ts` |                                                                                  |
| `adminShopSaleUpdateReturn`               | Object | `IAdminShopSaleUpdateReturn`               | `objects.ts` |                                                                                  |
| `adminShopSearchFindReturn`               | Object | `IAdminShopSearchFindReturn`               | `objects.ts` |                                                                                  |
| `adminShopSettingsSaveReturn`             | Object | `IAdminShopSettingsSaveReturn`             | `objects.ts` |                                                                                  |
| `adminShopTaxDeleteReturn`                | Object | `IAdminShopTaxDeleteReturn`                | `objects.ts` |                                                                                  |
| `adminShopTaxSaveReturn`                  | Object | `IAdminShopTaxSaveReturn`                  | `objects.ts` |                                                                                  |
| `adminShopVariantGroupDeleteReturn`       | Object | `IAdminShopVariantGroupDeleteReturn`       | `objects.ts` |                                                                                  |
| `adminShopVariantGroupListReturn`         | Object | `IAdminShopVariantGroupListReturn`         | `objects.ts` |                                                                                  |
| `adminShopVariantGroupSaveReturn`         | Object | `IAdminShopVariantGroupSaveReturn`         | `objects.ts` |                                                                                  |
| `adminStatsLiveReturn`                    | Object | `IAdminStatsLiveReturn`                    | `objects.ts` |                                                                                  |
| `adminStatsNewUsersReturn`                | Object | `IAdminStatsNewUsersReturn`                | `objects.ts` |                                                                                  |
| `adminStatsOverviewReturn`                | Object | `IAdminStatsOverviewReturn`                | `objects.ts` |                                                                                  |
| `adminStatsSecurityReturn`                | Object | `IAdminStatsSecurityReturn`                | `objects.ts` |                                                                                  |
| `adminSystemBuildDeployReturn`            | Object | `IAdminSystemBuildDeployReturn`            | `objects.ts` |                                                                                  |
| `adminSystemBuildLogReturn`               | Object | `IAdminSystemBuildLogReturn`               | `objects.ts` |                                                                                  |
| `adminSystemDeploysReturn`                | Object | `IAdminSystemDeploysReturn`                | `objects.ts` |                                                                                  |
| `adminSystemDocsListReturn`               | Object | `IAdminSystemDocsListReturn`               | `objects.ts` |                                                                                  |
| `adminSystemReleasePlanReturn`            | Object | `IAdminSystemReleasePlanReturn`            | `objects.ts` |                                                                                  |
| `adminSystemRuntimeDeployReturn`          | Object | `IAdminSystemRuntimeDeployReturn`          | `objects.ts` |                                                                                  |
| `adminSystemStorageReturn`                | Object | `IAdminSystemStorageReturn`                | `objects.ts` |                                                                                  |
| `adminTextBlockCacheGetReturn`            | Object | `IAdminTextBlockCacheGetReturn`            | `objects.ts` |                                                                                  |
| `adminTextBlockCacheSetReturn`            | Object | `IAdminTextBlockCacheSetReturn`            | `objects.ts` |                                                                                  |
| `adminTextBlockCacheWarmReturn`           | Object | `IAdminTextBlockCacheWarmReturn`           | `objects.ts` |                                                                                  |
| `adminTextBlockImportJsonReturn`          | Object | `IAdminTextBlockImportJsonReturn`          | `objects.ts` |                                                                                  |
| `adminTextBlockListReturn`                | Object | `IAdminTextBlockListReturn`                | `objects.ts` |                                                                                  |
| `adminTextBlockRemoveReturn`              | Object | `IAdminTextBlockRemoveReturn`              | `objects.ts` |                                                                                  |
| `adminTextBlockSaveReturn`                | Object | `IAdminTextBlockSaveReturn`                | `objects.ts` |                                                                                  |
| `adminUserCreateReturn`                   | Object | `IAdminUserCreateReturn`                   | `objects.ts` |                                                                                  |
| `adminUserForceDeleteReturn`              | Object | `IAdminUserForceDeleteReturn`              | `objects.ts` |                                                                                  |
| `adminUserGetReturn`                      | Object | `IAdminUserGetReturn`                      | `objects.ts` |                                                                                  |
| `adminUserSearchReturn`                   | Object | `IAdminUserSearchReturn`                   | `objects.ts` |                                                                                  |
| `authAdminBanInfoReturn`                  | Object | `IAuthAdminBanInfoReturn`                  | `objects.ts` |                                                                                  |
| `authAdminBanReturn`                      | Object | `IAuthAdminBanReturn`                      | `objects.ts` |                                                                                  |
| `authAdminUnbanReturn`                    | Object | `IAuthAdminUnbanReturn`                    | `objects.ts` |                                                                                  |
| `authAliasCheckReturn`                    | Object | `IAuthAliasCheckReturn`                    | `objects.ts` |                                                                                  |
| `authCheck`                               | Object | `IAuthCheck`                               | `objects.ts` |                                                                                  |
| `authCodeSendReturn`                      | Object | `IAuthCodeSendReturn`                      | `objects.ts` |                                                                                  |
| `authCodeVerifyReturn`                    | Object | `IAuthCodeVerifyReturn`                    | `objects.ts` |                                                                                  |
| `authDeleteCancelReturn`                  | Object | `IAuthDeleteCancelReturn`                  | `objects.ts` |                                                                                  |
| `authDeleteRequestReturn`                 | Object | `IAuthDeleteRequestReturn`                 | `objects.ts` |                                                                                  |
| `authEmailChangeReturn`                   | Object | `IAuthEmailChangeReturn`                   | `objects.ts` |                                                                                  |
| `authEmailConfirmReturn`                  | Object | `IAuthEmailConfirmReturn`                  | `objects.ts` |                                                                                  |
| `authExportReturn`                        | Object | `IAuthExportReturn`                        | `objects.ts` |                                                                                  |
| `authIdentifyReturn`                      | Object | `IAuthIdentifyReturn`                      | `objects.ts` |                                                                                  |
| `authInviteInfoReturn`                    | Object | `IAuthInviteInfoReturn`                    | `objects.ts` |                                                                                  |
| `authInviteRenewReturn`                   | Object | `IAuthInviteRenewReturn`                   | `objects.ts` |                                                                                  |
| `authInviteReturn`                        | Object | `IAuthInviteReturn`                        | `objects.ts` |                                                                                  |
| `authPasskeyLoginReturn`                  | Object | `IAuthPasskeyLoginReturn`                  | `objects.ts` |                                                                                  |
| `authPasskeyOptionsReturn`                | Object | `IAuthPasskeyOptionsReturn`                | `objects.ts` |                                                                                  |
| `authPasskeyRegisterOptionsReturn`        | Object | `IAuthPasskeyRegisterOptionsReturn`        | `objects.ts` |                                                                                  |
| `authPasskeyRegisterReturn`               | Object | `IAuthPasskeyRegisterReturn`               | `objects.ts` |                                                                                  |
| `authPasskeyRemoveReturn`                 | Object | `IAuthPasskeyRemoveReturn`                 | `objects.ts` |                                                                                  |
| `authPasskeyRenameReturn`                 | Object | `IAuthPasskeyRenameReturn`                 | `objects.ts` |                                                                                  |
| `authPasswordReturn`                      | Object | `IAuthPasswordReturn`                      | `objects.ts` |                                                                                  |
| `authPasswordSetReturn`                   | Object | `IAuthPasswordSetReturn`                   | `objects.ts` |                                                                                  |
| `authRecoveryRenewReturn`                 | Object | `IAuthRecoveryRenewReturn`                 | `objects.ts` |                                                                                  |
| `authRegisterReturn`                      | Object | `IAuthRegisterReturn`                      | `objects.ts` |                                                                                  |
| `authResetReturn`                         | Object | `IAuthResetReturn`                         | `objects.ts` |                                                                                  |
| `authSecurityReturn`                      | Object | `IAuthSecurityReturn`                      | `objects.ts` |                                                                                  |
| `authSessionRevokeOthersReturn`           | Object | `IAuthSessionRevokeOthersReturn`           | `objects.ts` |                                                                                  |
| `authSessionRevokeReturn`                 | Object | `IAuthSessionRevokeReturn`                 | `objects.ts` |                                                                                  |
| `authSessionsReturn`                      | Object | `IAuthSessionsReturn`                      | `objects.ts` |                                                                                  |
| `authSudoCodeSendReturn`                  | Object | `IAuthSudoCodeSendReturn`                  | `objects.ts` |                                                                                  |
| `authSudoPasskeyOptionsReturn`            | Object | `IAuthSudoPasskeyOptionsReturn`            | `objects.ts` |                                                                                  |
| `authSudoReturn`                          | Object | `IAuthSudoReturn`                          | `objects.ts` |                                                                                  |
| `authTotpDisableReturn`                   | Object | `IAuthTotpDisableReturn`                   | `objects.ts` |                                                                                  |
| `authTotpEnableReturn`                    | Object | `IAuthTotpEnableReturn`                    | `objects.ts` |                                                                                  |
| `authTotpReturn`                          | Object | `IAuthTotpReturn`                          | `objects.ts` |                                                                                  |
| `authTotpSetupReturn`                     | Object | `IAuthTotpSetupReturn`                     | `objects.ts` |                                                                                  |
| `Boolean`                                 | Scalar | –                                          | built-in     | The `Boolean` scalar type represents `true` or `false`.                          |
| `brandGetReturn`                          | Object | `IBrandGetReturn`                          | `objects.ts` |                                                                                  |
| `chatEndReturn`                           | Object | `IChatEndReturn`                           | `objects.ts` |                                                                                  |
| `chatListReturn`                          | Object | `IChatListReturn`                          | `objects.ts` |                                                                                  |
| `chatMessagesReturn`                      | Object | `IChatMessagesReturn`                      | `objects.ts` |                                                                                  |
| `chatReadReturn`                          | Object | `IChatReadReturn`                          | `objects.ts` |                                                                                  |
| `chatSendReturn`                          | Object | `IChatSendReturn`                          | `objects.ts` |                                                                                  |
| `chatTypingReturn`                        | Object | `IChatTypingReturn`                        | `objects.ts` |                                                                                  |
| `clientReadDataReturn`                    | Object | `IClientReadDataReturn`                    | `objects.ts` |                                                                                  |
| `clientStatusReturn`                      | Object | `IClientStatusReturn`                      | `objects.ts` |                                                                                  |
| `clientUserMata`                          | Object | `IClientUserMata`                          | `objects.ts` |                                                                                  |
| `clientWriteDataReturn`                   | Object | `IClientWriteDataReturn`                   | `objects.ts` |                                                                                  |
| `configAppAuthReturn`                     | Object | `IConfigAppAuthReturn`                     | `objects.ts` |                                                                                  |
| `configAppAuthSetReturn`                  | Object | `IConfigAppAuthSetReturn`                  | `objects.ts` |                                                                                  |
| `configImportReturn`                      | Object | `IConfigImportReturn`                      | `objects.ts` |                                                                                  |
| `configRegistrationRolesReturn`           | Object | `IConfigRegistrationRolesReturn`           | `objects.ts` |                                                                                  |
| `configRegistrationRolesSetReturn`        | Object | `IConfigRegistrationRolesSetReturn`        | `objects.ts` |                                                                                  |
| `createAuthTokenReturn`                   | Object | `ICreateAuthTokenReturn`                   | `objects.ts` |                                                                                  |
| `createDummyUsersReturn`                  | Object | `ICreateDummyUsersReturn`                  | `objects.ts` |                                                                                  |
| `currencyGetReturn`                       | Object | `ICurrencyGetReturn`                       | `objects.ts` |                                                                                  |
| `currencyParams`                          | Input  | `ICurrencyParams`                          | `inputs.ts`  |                                                                                  |
| `DateTime`                                | Scalar | `ScalarDateTime`                           | `scalars.ts` |                                                                                  |
| `dbFilter`                                | Input  | `IDbFilter`                                | `inputs.ts`  |                                                                                  |
| `dbFilter_enum`                           | Enum   | `DbFilterEnum`                             | `enums.ts`   |                                                                                  |
| `dbOrder`                                 | Input  | `IDbOrder`                                 | `inputs.ts`  |                                                                                  |
| `dbOrder_enum`                            | Enum   | `DbOrderEnum`                              | `enums.ts`   |                                                                                  |
| `dbPagination`                            | Input  | `IDbPagination`                            | `inputs.ts`  |                                                                                  |
| `dbQueryOptions`                          | Input  | `IDbQueryOptions`                          | `inputs.ts`  |                                                                                  |
| `dbResourceCreateResult`                  | Object | `IDbResourceCreateResult`                  | `objects.ts` |                                                                                  |
| `dbResourceDeleteResult`                  | Object | `IDbResourceDeleteResult`                  | `objects.ts` |                                                                                  |
| `dbResourceReadResult`                    | Object | `IDbResourceReadResult`                    | `objects.ts` |                                                                                  |
| `dbResourceWriteResult`                   | Object | `IDbResourceWriteResult`                   | `objects.ts` |                                                                                  |
| `debugClientReportReturn`                 | Object | `IDebugClientReportReturn`                 | `objects.ts` |                                                                                  |
| `debugReportDeleteReturn`                 | Object | `IDebugReportDeleteReturn`                 | `objects.ts` |                                                                                  |
| `debugReportListReturn`                   | Object | `IDebugReportListReturn`                   | `objects.ts` |                                                                                  |
| `deleteAllDummyUsersReturn`               | Object | `IDeleteAllDummyUsersReturn`               | `objects.ts` |                                                                                  |
| `deleteMediaReturn`                       | Object | `IDeleteMediaReturn`                       | `objects.ts` |                                                                                  |
| `developerTestReturn`                     | Object | `IDeveloperTestReturn`                     | `objects.ts` |                                                                                  |
| `developerTestSourceReturn`               | Object | `IDeveloperTestSourceReturn`               | `objects.ts` |                                                                                  |
| `Email`                                   | Scalar | `ScalarEmail`                              | `scalars.ts` |                                                                                  |
| `findOptions`                             | Input  | `IFindOptions`                             | `inputs.ts`  |                                                                                  |
| `Float`                                   | Scalar | –                                          | built-in     | The `Float` scalar type represents signed double-precision fractional values as… |
| `getLocationByCoords`                     | Object | `IGetLocationByCoords`                     | `objects.ts` |                                                                                  |
| `getLocationByCoordsAddress`              | Object | `IGetLocationByCoordsAddress`              | `objects.ts` |                                                                                  |
| `getLocationByIp`                         | Object | `IGetLocationByIp`                         | `objects.ts` |                                                                                  |
| `googleAuthAfterReturn`                   | Object | `IGoogleAuthAfterReturn`                   | `objects.ts` |                                                                                  |
| `holidays`                                | Object | `IHolidays`                                | `objects.ts` |                                                                                  |
| `holidaysItems`                           | Object | `IHolidaysItems`                           | `objects.ts` |                                                                                  |
| `ID`                                      | Scalar | `ScalarID`                                 | `scalars.ts` | The `ID` scalar type represents a unique identifier, often used to refetch an o… |
| `Int`                                     | Scalar | –                                          | built-in     | The `Int` scalar type represents non-fractional signed whole numeric values.     |
| `JSON`                                    | Scalar | `ScalarJSON`                               | `scalars.ts` |                                                                                  |
| `legalPageGetReturn`                      | Object | `ILegalPageGetReturn`                      | `objects.ts` |                                                                                  |
| `legalPageListReturn`                     | Object | `ILegalPageListReturn`                     | `objects.ts` |                                                                                  |
| `linkCreateReturn`                        | Object | `ILinkCreateReturn`                        | `objects.ts` |                                                                                  |
| `linkParseReturn`                         | Object | `ILinkParseReturn`                         | `objects.ts` |                                                                                  |
| `loadNews`                                | Object | `ILoadNews`                                | `objects.ts` |                                                                                  |
| `loadNewsArticles`                        | Object | `ILoadNewsArticles`                        | `objects.ts` |                                                                                  |
| `loadNewsArticlesStreams`                 | Object | `ILoadNewsArticlesStreams`                 | `objects.ts` |                                                                                  |
| `loadNewsArticlesTags`                    | Object | `ILoadNewsArticlesTags`                    | `objects.ts` |                                                                                  |
| `loadNewsArticlesTeaserImage`             | Object | `ILoadNewsArticlesTeaserImage`             | `objects.ts` |                                                                                  |
| `localePackResolverPackReturn`            | Object | `ILocalePackResolverPackReturn`            | `objects.ts` |                                                                                  |
| `localeResolverLocalesReturn`             | Object | `ILocaleResolverLocalesReturn`             | `objects.ts` |                                                                                  |
| `locationReverseReturn`                   | Object | `ILocationReverseReturn`                   | `objects.ts` |                                                                                  |
| `mailerSendReturn`                        | Object | `IMailerSendReturn`                        | `objects.ts` |                                                                                  |
| `menuOpenReturn`                          | Object | `IMenuOpenReturn`                          | `objects.ts` |                                                                                  |
| `musicArtistBannerReturn`                 | Object | `IMusicArtistBannerReturn`                 | `objects.ts` |                                                                                  |
| `musicArtistListReturn`                   | Object | `IMusicArtistListReturn`                   | `objects.ts` |                                                                                  |
| `musicArtistReturn`                       | Object | `IMusicArtistReturn`                       | `objects.ts` |                                                                                  |
| `musicArtistUpdateReturn`                 | Object | `IMusicArtistUpdateReturn`                 | `objects.ts` |                                                                                  |
| `musicDebugLogCreateReturn`               | Object | `IMusicDebugLogCreateReturn`               | `objects.ts` |                                                                                  |
| `musicPlaylistAddTrackReturn`             | Object | `IMusicPlaylistAddTrackReturn`             | `objects.ts` |                                                                                  |
| `musicPlaylistCreateReturn`               | Object | `IMusicPlaylistCreateReturn`               | `objects.ts` |                                                                                  |
| `musicPlaylistListReturn`                 | Object | `IMusicPlaylistListReturn`                 | `objects.ts` |                                                                                  |
| `musicPlaylistLoadReturn`                 | Object | `IMusicPlaylistLoadReturn`                 | `objects.ts` |                                                                                  |
| `musicPlaylistMoveTrackReturn`            | Object | `IMusicPlaylistMoveTrackReturn`            | `objects.ts` |                                                                                  |
| `musicPlaylistRemoveReturn`               | Object | `IMusicPlaylistRemoveReturn`               | `objects.ts` |                                                                                  |
| `musicPlaylistRemoveTrackReturn`          | Object | `IMusicPlaylistRemoveTrackReturn`          | `objects.ts` |                                                                                  |
| `musicPlaylistUpdateReturn`               | Object | `IMusicPlaylistUpdateReturn`               | `objects.ts` |                                                                                  |
| `musicTrackClipReturn`                    | Object | `IMusicTrackClipReturn`                    | `objects.ts` |                                                                                  |
| `musicTrackCreateReturn`                  | Object | `IMusicTrackCreateReturn`                  | `objects.ts` |                                                                                  |
| `musicTrackDeleteReturn`                  | Object | `IMusicTrackDeleteReturn`                  | `objects.ts` |                                                                                  |
| `musicTrackDownloadReturn`                | Object | `IMusicTrackDownloadReturn`                | `objects.ts` |                                                                                  |
| `musicTrackLikeReturn`                    | Object | `IMusicTrackLikeReturn`                    | `objects.ts` |                                                                                  |
| `musicTrackListenReturn`                  | Object | `IMusicTrackListenReturn`                  | `objects.ts` |                                                                                  |
| `musicTrackListReturn`                    | Object | `IMusicTrackListReturn`                    | `objects.ts` |                                                                                  |
| `musicTrackLoadReturn`                    | Object | `IMusicTrackLoadReturn`                    | `objects.ts` |                                                                                  |
| `musicTrackPlayReturn`                    | Object | `IMusicTrackPlayReturn`                    | `objects.ts` |                                                                                  |
| `musicTrackReactionsReturn`               | Object | `IMusicTrackReactionsReturn`               | `objects.ts` |                                                                                  |
| `musicTrackReactReturn`                   | Object | `IMusicTrackReactReturn`                   | `objects.ts` |                                                                                  |
| `musicTrackSearchReturn`                  | Object | `IMusicTrackSearchReturn`                  | `objects.ts` |                                                                                  |
| `musicTrackStatsReturn`                   | Object | `IMusicTrackStatsReturn`                   | `objects.ts` |                                                                                  |
| `musicTrackUpdateReturn`                  | Object | `IMusicTrackUpdateReturn`                  | `objects.ts` |                                                                                  |
| `musicTrackVideoReturn`                   | Object | `IMusicTrackVideoReturn`                   | `objects.ts` |                                                                                  |
| `Mutation`                                | Object | `IMutation`                                | `objects.ts` |                                                                                  |
| `myEventsCalendarCreateReturn`            | Object | `IMyEventsCalendarCreateReturn`            | `objects.ts` |                                                                                  |
| `myEventsCalendarDeleteReturn`            | Object | `IMyEventsCalendarDeleteReturn`            | `objects.ts` |                                                                                  |
| `myEventsCalendarListReturn`              | Object | `IMyEventsCalendarListReturn`              | `objects.ts` |                                                                                  |
| `myEventsCalendarLoadReturn`              | Object | `IMyEventsCalendarLoadReturn`              | `objects.ts` |                                                                                  |
| `myEventsCalendarUpdateReturn`            | Object | `IMyEventsCalendarUpdateReturn`            | `objects.ts` |                                                                                  |
| `myEventsCancelPauseAddReturn`            | Object | `IMyEventsCancelPauseAddReturn`            | `objects.ts` |                                                                                  |
| `myEventsCancelPauseRemoveReturn`         | Object | `IMyEventsCancelPauseRemoveReturn`         | `objects.ts` |                                                                                  |
| `myEventsCancelSetReturn`                 | Object | `IMyEventsCancelSetReturn`                 | `objects.ts` |                                                                                  |
| `myEventsChecklistItemAddReturn`          | Object | `IMyEventsChecklistItemAddReturn`          | `objects.ts` |                                                                                  |
| `myEventsChecklistItemRemoveReturn`       | Object | `IMyEventsChecklistItemRemoveReturn`       | `objects.ts` |                                                                                  |
| `myEventsChecklistLoadReturn`             | Object | `IMyEventsChecklistLoadReturn`             | `objects.ts` |                                                                                  |
| `myEventsChecklistToggleReturn`           | Object | `IMyEventsChecklistToggleReturn`           | `objects.ts` |                                                                                  |
| `myEventsDutyLoadReturn`                  | Object | `IMyEventsDutyLoadReturn`                  | `objects.ts` |                                                                                  |
| `myEventsDutySetReturn`                   | Object | `IMyEventsDutySetReturn`                   | `objects.ts` |                                                                                  |
| `myEventsDutyTaskRemoveReturn`            | Object | `IMyEventsDutyTaskRemoveReturn`            | `objects.ts` |                                                                                  |
| `myEventsDutyTaskSaveReturn`              | Object | `IMyEventsDutyTaskSaveReturn`              | `objects.ts` |                                                                                  |
| `myEventsEventCreateReturn`               | Object | `IMyEventsEventCreateReturn`               | `objects.ts` |                                                                                  |
| `myEventsEventDeleteReturn`               | Object | `IMyEventsEventDeleteReturn`               | `objects.ts` |                                                                                  |
| `myEventsEventHistoryReturn`              | Object | `IMyEventsEventHistoryReturn`              | `objects.ts` |                                                                                  |
| `myEventsEventListReturn`                 | Object | `IMyEventsEventListReturn`                 | `objects.ts` |                                                                                  |
| `myEventsEventLoadReturn`                 | Object | `IMyEventsEventLoadReturn`                 | `objects.ts` |                                                                                  |
| `myEventsEventRestoreReturn`              | Object | `IMyEventsEventRestoreReturn`              | `objects.ts` |                                                                                  |
| `myEventsEventRsvpReturn`                 | Object | `IMyEventsEventRsvpReturn`                 | `objects.ts` |                                                                                  |
| `myEventsEventTrashReturn`                | Object | `IMyEventsEventTrashReturn`                | `objects.ts` |                                                                                  |
| `myEventsEventUpdateReturn`               | Object | `IMyEventsEventUpdateReturn`               | `objects.ts` |                                                                                  |
| `myEventsMemberAcceptReturn`              | Object | `IMyEventsMemberAcceptReturn`              | `objects.ts` |                                                                                  |
| `myEventsMemberDeclineReturn`             | Object | `IMyEventsMemberDeclineReturn`             | `objects.ts` |                                                                                  |
| `myEventsMemberInviteReturn`              | Object | `IMyEventsMemberInviteReturn`              | `objects.ts` |                                                                                  |
| `myEventsMemberLeaveReturn`               | Object | `IMyEventsMemberLeaveReturn`               | `objects.ts` |                                                                                  |
| `myEventsMemberRemoveReturn`              | Object | `IMyEventsMemberRemoveReturn`              | `objects.ts` |                                                                                  |
| `myEventsMemberSetRoleReturn`             | Object | `IMyEventsMemberSetRoleReturn`             | `objects.ts` |                                                                                  |
| `myEventsShareCreateReturn`               | Object | `IMyEventsShareCreateReturn`               | `objects.ts` |                                                                                  |
| `myEventsShareGuestRemoveReturn`          | Object | `IMyEventsShareGuestRemoveReturn`          | `objects.ts` |                                                                                  |
| `myEventsShareListReturn`                 | Object | `IMyEventsShareListReturn`                 | `objects.ts` |                                                                                  |
| `myEventsSharePublicGetReturn`            | Object | `IMyEventsSharePublicGetReturn`            | `objects.ts` |                                                                                  |
| `myEventsSharePublicRsvpReturn`           | Object | `IMyEventsSharePublicRsvpReturn`           | `objects.ts` |                                                                                  |
| `myEventsShareRevokeReturn`               | Object | `IMyEventsShareRevokeReturn`               | `objects.ts` |                                                                                  |
| `newsTypes_enum`                          | Enum   | `NewsTypesEnum`                            | `enums.ts`   |                                                                                  |
| `pagination`                              | Input  | `IPagination`                              | `inputs.ts`  |                                                                                  |
| `Password`                                | Scalar | `ScalarPassword`                           | `scalars.ts` |                                                                                  |
| `Query`                                   | Object | `IQuery`                                   | `objects.ts` |                                                                                  |
| `resumeCreateReturn`                      | Object | `IResumeCreateReturn`                      | `objects.ts` |                                                                                  |
| `resumeDeleteReturn`                      | Object | `IResumeDeleteReturn`                      | `objects.ts` |                                                                                  |
| `resumeImportJsonReturn`                  | Object | `IResumeImportJsonReturn`                  | `objects.ts` |                                                                                  |
| `resumeListReturn`                        | Object | `IResumeListReturn`                        | `objects.ts` |                                                                                  |
| `resumeLoadReturn`                        | Object | `IResumeLoadReturn`                        | `objects.ts` |                                                                                  |
| `resumeUpdateContentReturn`               | Object | `IResumeUpdateContentReturn`               | `objects.ts` |                                                                                  |
| `resumeUpdateReturn`                      | Object | `IResumeUpdateReturn`                      | `objects.ts` |                                                                                  |
| `search`                                  | Object | `ISearch`                                  | `objects.ts` |                                                                                  |
| `searchConfig`                            | Object | `ISearchConfig`                            | `objects.ts` |                                                                                  |
| `searchConfigConfig`                      | Object | `ISearchConfigConfig`                      | `objects.ts` |                                                                                  |
| `searchConfigConfigBundles`               | Object | `ISearchConfigConfigBundles`               | `objects.ts` |                                                                                  |
| `searchItems`                             | Object | `ISearchItems`                             | `objects.ts` |                                                                                  |
| `searchItemsRoute`                        | Object | `ISearchItemsRoute`                        | `objects.ts` |                                                                                  |
| `searchOptions`                           | Input  | `ISearchOptions`                           | `inputs.ts`  |                                                                                  |
| `sendMailContext`                         | Input  | `ISendMailContext`                         | `inputs.ts`  |                                                                                  |
| `sendMailReturn`                          | Object | `ISendMailReturn`                          | `objects.ts` |                                                                                  |
| `seoConfigReturn`                         | Object | `ISeoConfigReturn`                         | `objects.ts` |                                                                                  |
| `shopAccountAddressesReturn`              | Object | `IShopAccountAddressesReturn`              | `objects.ts` |                                                                                  |
| `shopAccountAddressRemoveReturn`          | Object | `IShopAccountAddressRemoveReturn`          | `objects.ts` |                                                                                  |
| `shopAccountAddressSaveReturn`            | Object | `IShopAccountAddressSaveReturn`            | `objects.ts` |                                                                                  |
| `shopAccountCartGetReturn`                | Object | `IShopAccountCartGetReturn`                | `objects.ts` |                                                                                  |
| `shopAccountCartMergeReturn`              | Object | `IShopAccountCartMergeReturn`              | `objects.ts` |                                                                                  |
| `shopAccountCartSaveReturn`               | Object | `IShopAccountCartSaveReturn`               | `objects.ts` |                                                                                  |
| `shopAccountOrderCancelReturn`            | Object | `IShopAccountOrderCancelReturn`            | `objects.ts` |                                                                                  |
| `shopAccountOrderDocumentReturn`          | Object | `IShopAccountOrderDocumentReturn`          | `objects.ts` |                                                                                  |
| `shopAccountOrderReturn`                  | Object | `IShopAccountOrderReturn`                  | `objects.ts` |                                                                                  |
| `shopAccountOrdersReturn`                 | Object | `IShopAccountOrdersReturn`                 | `objects.ts` |                                                                                  |
| `shopAccountRequestCancelReturn`          | Object | `IShopAccountRequestCancelReturn`          | `objects.ts` |                                                                                  |
| `shopAccountRequestReturn`                | Object | `IShopAccountRequestReturn`                | `objects.ts` |                                                                                  |
| `shopAccountRequestsReturn`               | Object | `IShopAccountRequestsReturn`               | `objects.ts` |                                                                                  |
| `shopAccountWishlistGetReturn`            | Object | `IShopAccountWishlistGetReturn`            | `objects.ts` |                                                                                  |
| `shopAccountWishlistSetReturn`            | Object | `IShopAccountWishlistSetReturn`            | `objects.ts` |                                                                                  |
| `shopCaptchaChallengeReturn`              | Object | `IShopCaptchaChallengeReturn`              | `objects.ts` |                                                                                  |
| `shopCartCheckReturn`                     | Object | `IShopCartCheckReturn`                     | `objects.ts` |                                                                                  |
| `shopCatalogReturn`                       | Object | `IShopCatalogReturn`                       | `objects.ts` |                                                                                  |
| `shopCategoryPageReturn`                  | Object | `IShopCategoryPageReturn`                  | `objects.ts` |                                                                                  |
| `shopCheckoutSendReturn`                  | Object | `IShopCheckoutSendReturn`                  | `objects.ts` |                                                                                  |
| `shopHomeReturn`                          | Object | `IShopHomeReturn`                          | `objects.ts` |                                                                                  |
| `shopInvoiceReturn`                       | Object | `IShopInvoiceReturn`                       | `objects.ts` |                                                                                  |
| `shopItemReturn`                          | Object | `IShopItemReturn`                          | `objects.ts` |                                                                                  |
| `shopItemsReturn`                         | Object | `IShopItemsReturn`                         | `objects.ts` |                                                                                  |
| `shopOfferAcceptReturn`                   | Object | `IShopOfferAcceptReturn`                   | `objects.ts` |                                                                                  |
| `shopOfferDeclineReturn`                  | Object | `IShopOfferDeclineReturn`                  | `objects.ts` |                                                                                  |
| `shopPageReturn`                          | Object | `IShopPageReturn`                          | `objects.ts` |                                                                                  |
| `shopReferenceReturn`                     | Object | `IShopReferenceReturn`                     | `objects.ts` |                                                                                  |
| `shopReferencesReturn`                    | Object | `IShopReferencesReturn`                    | `objects.ts` |                                                                                  |
| `shopRequestFileUploadReturn`             | Object | `IShopRequestFileUploadReturn`             | `objects.ts` |                                                                                  |
| `shopRequestSendReturn`                   | Object | `IShopRequestSendReturn`                   | `objects.ts` |                                                                                  |
| `shopRequestStatusReturn`                 | Object | `IShopRequestStatusReturn`                 | `objects.ts` |                                                                                  |
| `shopSaleStatusReturn`                    | Object | `IShopSaleStatusReturn`                    | `objects.ts` |                                                                                  |
| `singleSearch`                            | Object | `ISingleSearch`                            | `objects.ts` |                                                                                  |
| `sitePageDisplayModeReturn`               | Object | `ISitePageDisplayModeReturn`               | `objects.ts` |                                                                                  |
| `sitePageGetReturn`                       | Object | `ISitePageGetReturn`                       | `objects.ts` |                                                                                  |
| `sitePageMenuReturn`                      | Object | `ISitePageMenuReturn`                      | `objects.ts` |                                                                                  |
| `statsTrackReturn`                        | Object | `IStatsTrackReturn`                        | `objects.ts` |                                                                                  |
| `storageReadReturn`                       | Object | `IStorageReadReturn`                       | `objects.ts` |                                                                                  |
| `storageWriteReturn`                      | Object | `IStorageWriteReturn`                      | `objects.ts` |                                                                                  |
| `String`                                  | Scalar | –                                          | built-in     | The `String` scalar type represents textual data, represented as UTF-8 characte… |
| `switch_enum`                             | Enum   | `SwitchEnum`                               | `enums.ts`   |                                                                                  |
| `systemVersionReturn`                     | Object | `ISystemVersionReturn`                     | `objects.ts` |                                                                                  |
| `templateRenderReturn`                    | Object | `ITemplateRenderReturn`                    | `objects.ts` |                                                                                  |
| `textBlockBlockReturn`                    | Object | `ITextBlockBlockReturn`                    | `objects.ts` |                                                                                  |
| `timelineBestEntriesReturn`               | Object | `ITimelineBestEntriesReturn`               | `objects.ts` |                                                                                  |
| `timelineCategoryInput`                   | Input  | `ITimelineCategoryInput`                   | `inputs.ts`  |                                                                                  |
| `timelineComment`                         | Object | `ITimelineComment`                         | `objects.ts` |                                                                                  |
| `timelineCommentCreator`                  | Object | `ITimelineCommentCreator`                  | `objects.ts` |                                                                                  |
| `timelineCommentDeleteReturn`             | Object | `ITimelineCommentDeleteReturn`             | `objects.ts` |                                                                                  |
| `timelineCommentsListing`                 | Object | `ITimelineCommentsListing`                 | `objects.ts` |                                                                                  |
| `timelineCommentsListingComments`         | Object | `ITimelineCommentsListingComments`         | `objects.ts` |                                                                                  |
| `timelineCommentsListingCommentsCreator`  | Object | `ITimelineCommentsListingCommentsCreator`  | `objects.ts` |                                                                                  |
| `timelineCommentsListingCommentsState`    | Object | `ITimelineCommentsListingCommentsState`    | `objects.ts` |                                                                                  |
| `timelineCommentState`                    | Object | `ITimelineCommentState`                    | `objects.ts` |                                                                                  |
| `timelineCommentWriteReturn`              | Object | `ITimelineCommentWriteReturn`              | `objects.ts` |                                                                                  |
| `timelineCreateEntryReturn`               | Object | `ITimelineCreateEntryReturn`               | `objects.ts` |                                                                                  |
| `timelineDeleteEntryReturn`               | Object | `ITimelineDeleteEntryReturn`               | `objects.ts` |                                                                                  |
| `timelineEntryEdit`                       | Object | `ITimelineEntryEdit`                       | `objects.ts` |                                                                                  |
| `timelineEntryInfo`                       | Object | `ITimelineEntryInfo`                       | `objects.ts` |                                                                                  |
| `timelineEntryInfoInfo`                   | Object | `ITimelineEntryInfoInfo`                   | `objects.ts` |                                                                                  |
| `timelineEntryInfoInfoComments`           | Object | `ITimelineEntryInfoInfoComments`           | `objects.ts` |                                                                                  |
| `timelineEntryInput`                      | Input  | `ITimelineEntryInput`                      | `inputs.ts`  |                                                                                  |
| `timelineEntryViewedReturn`               | Object | `ITimelineEntryViewedReturn`               | `objects.ts` |                                                                                  |
| `timelineFixEntriesReturn`                | Object | `ITimelineFixEntriesReturn`                | `objects.ts` |                                                                                  |
| `timelineGlobalStateReturn`               | Object | `ITimelineGlobalStateReturn`               | `objects.ts` |                                                                                  |
| `timelineListing`                         | Object | `ITimelineListing`                         | `objects.ts` |                                                                                  |
| `timelineListingEntries`                  | Object | `ITimelineListingEntries`                  | `objects.ts` |                                                                                  |
| `timelineListingOptions`                  | Input  | `ITimelineListingOptions`                  | `inputs.ts`  |                                                                                  |
| `timelineListingParams`                   | Object | `ITimelineListingParams`                   | `objects.ts` |                                                                                  |
| `timelineLoadConfigReturn`                | Object | `ITimelineLoadConfigReturn`                | `objects.ts` |                                                                                  |
| `timelineLoadEntry`                       | Object | `ITimelineLoadEntry`                       | `objects.ts` |                                                                                  |
| `timelineLoadEntryEntry`                  | Object | `ITimelineLoadEntryEntry`                  | `objects.ts` |                                                                                  |
| `timelineLoadEntryEntryData`              | Object | `ITimelineLoadEntryEntryData`              | `objects.ts` |                                                                                  |
| `timelineLoadEntryEntryDataCategory`      | Object | `ITimelineLoadEntryEntryDataCategory`      | `objects.ts` |                                                                                  |
| `timelineLoadEntryEntryDataCreator`       | Object | `ITimelineLoadEntryEntryDataCreator`       | `objects.ts` |                                                                                  |
| `timelineLoadEntryEntryDataFiles`         | Object | `ITimelineLoadEntryEntryDataFiles`         | `objects.ts` |                                                                                  |
| `timelineLoadEntryEntryDataFilesImages`   | Object | `ITimelineLoadEntryEntryDataFilesImages`   | `objects.ts` |                                                                                  |
| `timelineLoadEntryEntryDataFilesVideos`   | Object | `ITimelineLoadEntryEntryDataFilesVideos`   | `objects.ts` |                                                                                  |
| `timelineLoadEntryEntryDataInfo`          | Object | `ITimelineLoadEntryEntryDataInfo`          | `objects.ts` |                                                                                  |
| `timelineLoadEntryEntryDataInfoComments`  | Object | `ITimelineLoadEntryEntryDataInfoComments`  | `objects.ts` |                                                                                  |
| `timelineLoadEntryEntryRules`             | Object | `ITimelineLoadEntryEntryRules`             | `objects.ts` |                                                                                  |
| `timelineLoadEntryOptions`                | Input  | `ITimelineLoadEntryOptions`                | `inputs.ts`  |                                                                                  |
| `timelineLoadPostReturn`                  | Object | `ITimelineLoadPostReturn`                  | `objects.ts` |                                                                                  |
| `timelineLocationInput`                   | Input  | `ITimelineLocationInput`                   | `inputs.ts`  |                                                                                  |
| `timelinePageCreateReturn`                | Object | `ITimelinePageCreateReturn`                | `objects.ts` |                                                                                  |
| `timelinePageDeleteReturn`                | Object | `ITimelinePageDeleteReturn`                | `objects.ts` |                                                                                  |
| `timelinePageDirectoryReturn`             | Object | `ITimelinePageDirectoryReturn`             | `objects.ts` |                                                                                  |
| `timelinePageListReturn`                  | Object | `ITimelinePageListReturn`                  | `objects.ts` |                                                                                  |
| `timelinePageLoadReturn`                  | Object | `ITimelinePageLoadReturn`                  | `objects.ts` |                                                                                  |
| `timelinePageMemberReturn`                | Object | `ITimelinePageMemberReturn`                | `objects.ts` |                                                                                  |
| `timelinePageMembersReturn`               | Object | `ITimelinePageMembersReturn`               | `objects.ts` |                                                                                  |
| `timelinePageSaveReturn`                  | Object | `ITimelinePageSaveReturn`                  | `objects.ts` |                                                                                  |
| `timelinePageShareReturn`                 | Object | `ITimelinePageShareReturn`                 | `objects.ts` |                                                                                  |
| `timelinePollVoteReturn`                  | Object | `ITimelinePollVoteReturn`                  | `objects.ts` |                                                                                  |
| `timelineReactReturn`                     | Object | `ITimelineReactReturn`                     | `objects.ts` |                                                                                  |
| `timelineSearchInput`                     | Input  | `ITimelineSearchInput`                     | `inputs.ts`  |                                                                                  |
| `timelineTrendsTagsReturn`                | Object | `ITimelineTrendsTagsReturn`                | `objects.ts` |                                                                                  |
| `timelineUpdateEntryImagesReturn`         | Object | `ITimelineUpdateEntryImagesReturn`         | `objects.ts` |                                                                                  |
| `timelineUpdateEntryReturn`               | Object | `ITimelineUpdateEntryReturn`               | `objects.ts` |                                                                                  |
| `timelineUpdateEntryVideoReturn`          | Object | `ITimelineUpdateEntryVideoReturn`          | `objects.ts` |                                                                                  |
| `tokenValidateReturn`                     | Object | `ITokenValidateReturn`                     | `objects.ts` |                                                                                  |
| `Upload`                                  | Scalar | `ScalarUpload`                             | `scalars.ts` | The `Upload` scalar type represents a file upload.                               |
| `uploadFileReturn`                        | Object | `IUploadFileReturn`                        | `objects.ts` |                                                                                  |
| `uploadResult`                            | Object | `IUploadResult`                            | `objects.ts` |                                                                                  |
| `uploadResultUploaded`                    | Object | `IUploadResultUploaded`                    | `objects.ts` |                                                                                  |
| `uploadResultUploadedErrors`              | Object | `IUploadResultUploadedErrors`              | `objects.ts` |                                                                                  |
| `uploadResultUploadedMeta`                | Object | `IUploadResultUploadedMeta`                | `objects.ts` |                                                                                  |
| `userAccount`                             | Object | `IUserAccount`                             | `objects.ts` |                                                                                  |
| `userAliasExists`                         | Object | `IUserAliasExists`                         | `objects.ts` |                                                                                  |
| `userCheckAuth`                           | Object | `IUserCheckAuth`                           | `objects.ts` |                                                                                  |
| `userComparePasswordReturn`               | Object | `IUserComparePasswordReturn`               | `objects.ts` |                                                                                  |
| `userConfirmReturn`                       | Object | `IUserConfirmReturn`                       | `objects.ts` |                                                                                  |
| `userCreateParams`                        | Input  | `IUserCreateParams`                        | `inputs.ts`  |                                                                                  |
| `userCreateReturn`                        | Object | `IUserCreateReturn`                        | `objects.ts` |                                                                                  |
| `userCreateTokenReturn`                   | Object | `IUserCreateTokenReturn`                   | `objects.ts` |                                                                                  |
| `userDeleteReturn`                        | Object | `IUserDeleteReturn`                        | `objects.ts` |                                                                                  |
| `userDescription`                         | Object | `IUserDescription`                         | `objects.ts` |                                                                                  |
| `userDescriptionInput`                    | Input  | `IUserDescriptionInput`                    | `inputs.ts`  |                                                                                  |
| `userDetails`                             | Object | `IUserDetails`                             | `objects.ts` |                                                                                  |
| `userDetailsInput`                        | Input  | `IUserDetailsInput`                        | `inputs.ts`  |                                                                                  |
| `userEmailExists`                         | Object | `IUserEmailExists`                         | `objects.ts` |                                                                                  |
| `userGetById`                             | Object | `IUserGetById`                             | `objects.ts` |                                                                                  |
| `userGetByIdUser`                         | Object | `IUserGetByIdUser`                         | `objects.ts` |                                                                                  |
| `userGetInfo`                             | Object | `IUserGetInfo`                             | `objects.ts` |                                                                                  |
| `userGetInfoInfo`                         | Object | `IUserGetInfoInfo`                         | `objects.ts` |                                                                                  |
| `userGetMeta`                             | Object | `IUserGetMeta`                             | `objects.ts` |                                                                                  |
| `userHasAccessReturn`                     | Object | `IUserHasAccessReturn`                     | `objects.ts` |                                                                                  |
| `userInfoCardReturn`                      | Object | `IUserInfoCardReturn`                      | `objects.ts` |                                                                                  |
| `userInfoListReturn`                      | Object | `IUserInfoListReturn`                      | `objects.ts` |                                                                                  |
| `userList`                                | Object | `IUserList`                                | `objects.ts` |                                                                                  |
| `userListRecords`                         | Object | `IUserListRecords`                         | `objects.ts` |                                                                                  |
| `userLoadConfig`                          | Object | `IUserLoadConfig`                          | `objects.ts` |                                                                                  |
| `userLoginParams`                         | Input  | `IUserLoginParams`                         | `inputs.ts`  |                                                                                  |
| `userLoginReturn`                         | Object | `IUserLoginReturn`                         | `objects.ts` |                                                                                  |
| `userLogout`                              | Object | `IUserLogout`                              | `objects.ts` |                                                                                  |
| `userMediaListing`                        | Object | `IUserMediaListing`                        | `objects.ts` |                                                                                  |
| `userMediaListingRecords`                 | Object | `IUserMediaListingRecords`                 | `objects.ts` |                                                                                  |
| `userMetaData`                            | Object | `IUserMetaData`                            | `objects.ts` |                                                                                  |
| `userNotifyClearReturn`                   | Object | `IUserNotifyClearReturn`                   | `objects.ts` |                                                                                  |
| `userNotifyClearReturnState`              | Object | `IUserNotifyClearReturnState`              | `objects.ts` |                                                                                  |
| `userNotifyDeleteReturn`                  | Object | `IUserNotifyDeleteReturn`                  | `objects.ts` |                                                                                  |
| `userNotifyDeleteReturnState`             | Object | `IUserNotifyDeleteReturnState`             | `objects.ts` |                                                                                  |
| `userNotifyListing`                       | Object | `IUserNotifyListing`                       | `objects.ts` |                                                                                  |
| `userNotifyListingRecords`                | Object | `IUserNotifyListingRecords`                | `objects.ts` |                                                                                  |
| `userNotifyListingRecordsActions`         | Object | `IUserNotifyListingRecordsActions`         | `objects.ts` |                                                                                  |
| `userNotifyListingRecordsFrom`            | Object | `IUserNotifyListingRecordsFrom`            | `objects.ts` |                                                                                  |
| `userNotifyListingState`                  | Object | `IUserNotifyListingState`                  | `objects.ts` |                                                                                  |
| `userNotifyReturn`                        | Object | `IUserNotifyReturn`                        | `objects.ts` |                                                                                  |
| `userNotifySeenAllReturn`                 | Object | `IUserNotifySeenAllReturn`                 | `objects.ts` |                                                                                  |
| `userNotifySeenAllReturnState`            | Object | `IUserNotifySeenAllReturnState`            | `objects.ts` |                                                                                  |
| `userNotifySeenReturn`                    | Object | `IUserNotifySeenReturn`                    | `objects.ts` |                                                                                  |
| `userNotifySeenReturnState`               | Object | `IUserNotifySeenReturnState`               | `objects.ts` |                                                                                  |
| `userNotifyState`                         | Object | `IUserNotifyState`                         | `objects.ts` |                                                                                  |
| `userPasswordChangeReturn`                | Object | `IUserPasswordChangeReturn`                | `objects.ts` |                                                                                  |
| `userPasswordCreateReturn`                | Object | `IUserPasswordCreateReturn`                | `objects.ts` |                                                                                  |
| `userPasswordResetReturn`                 | Object | `IUserPasswordResetReturn`                 | `objects.ts` |                                                                                  |
| `userProfileData`                         | Object | `IUserProfileData`                         | `objects.ts` |                                                                                  |
| `userProfileLoad`                         | Object | `IUserProfileLoad`                         | `objects.ts` |                                                                                  |
| `userProfileParams`                       | Object | `IUserProfileParams`                       | `objects.ts` |                                                                                  |
| `userRelation`                            | Object | `IUserRelation`                            | `objects.ts` |                                                                                  |
| `userRelationAcceptReturn`                | Object | `IUserRelationAcceptReturn`                | `objects.ts` |                                                                                  |
| `userRelationBlockReturn`                 | Object | `IUserRelationBlockReturn`                 | `objects.ts` |                                                                                  |
| `userRelationCancelReturn`                | Object | `IUserRelationCancelReturn`                | `objects.ts` |                                                                                  |
| `userRelationCountsReturn`                | Object | `IUserRelationCountsReturn`                | `objects.ts` |                                                                                  |
| `userRelationListReturn`                  | Object | `IUserRelationListReturn`                  | `objects.ts` |                                                                                  |
| `userRelationRejectReturn`                | Object | `IUserRelationRejectReturn`                | `objects.ts` |                                                                                  |
| `userRelationRequestReturn`               | Object | `IUserRelationRequestReturn`               | `objects.ts` |                                                                                  |
| `userRelationStateReturn`                 | Object | `IUserRelationStateReturn`                 | `objects.ts` |                                                                                  |
| `userRelationSuggestionsReturn`           | Object | `IUserRelationSuggestionsReturn`           | `objects.ts` |                                                                                  |
| `userRelationUnblockReturn`               | Object | `IUserRelationUnblockReturn`               | `objects.ts` |                                                                                  |
| `userResetTeaserReturn`                   | Object | `IUserResetTeaserReturn`                   | `objects.ts` |                                                                                  |
| `userSetTeaserPositionReturn`             | Object | `IUserSetTeaserPositionReturn`             | `objects.ts` |                                                                                  |
| `userSettings`                            | Object | `IUserSettings`                            | `objects.ts` |                                                                                  |
| `userSettingsInput`                       | Input  | `IUserSettingsInput`                       | `inputs.ts`  |                                                                                  |
| `userTablesAnalysisReturn`                | Object | `IUserTablesAnalysisReturn`                | `objects.ts` |                                                                                  |
| `userTablesCellStyleReturn`               | Object | `IUserTablesCellStyleReturn`               | `objects.ts` |                                                                                  |
| `userTablesColumnAddReturn`               | Object | `IUserTablesColumnAddReturn`               | `objects.ts` |                                                                                  |
| `userTablesColumnRemoveReturn`            | Object | `IUserTablesColumnRemoveReturn`            | `objects.ts` |                                                                                  |
| `userTablesColumnUpdateReturn`            | Object | `IUserTablesColumnUpdateReturn`            | `objects.ts` |                                                                                  |
| `userTablesCommentAddReturn`              | Object | `IUserTablesCommentAddReturn`              | `objects.ts` |                                                                                  |
| `userTablesCommentCountsReturn`           | Object | `IUserTablesCommentCountsReturn`           | `objects.ts` |                                                                                  |
| `userTablesCommentListReturn`             | Object | `IUserTablesCommentListReturn`             | `objects.ts` |                                                                                  |
| `userTablesCommentRemoveReturn`           | Object | `IUserTablesCommentRemoveReturn`           | `objects.ts` |                                                                                  |
| `userTablesCreateReturn`                  | Object | `IUserTablesCreateReturn`                  | `objects.ts` |                                                                                  |
| `userTablesDeleteReturn`                  | Object | `IUserTablesDeleteReturn`                  | `objects.ts` |                                                                                  |
| `userTablesDuplicateReturn`               | Object | `IUserTablesDuplicateReturn`               | `objects.ts` |                                                                                  |
| `userTablesGetReturn`                     | Object | `IUserTablesGetReturn`                     | `objects.ts` |                                                                                  |
| `userTablesImageUploadReturn`             | Object | `IUserTablesImageUploadReturn`             | `objects.ts` |                                                                                  |
| `userTablesListReturn`                    | Object | `IUserTablesListReturn`                    | `objects.ts` |                                                                                  |
| `userTablesMemberListReturn`              | Object | `IUserTablesMemberListReturn`              | `objects.ts` |                                                                                  |
| `userTablesMemberRemoveReturn`            | Object | `IUserTablesMemberRemoveReturn`            | `objects.ts` |                                                                                  |
| `userTablesMemberSetReturn`               | Object | `IUserTablesMemberSetReturn`               | `objects.ts` |                                                                                  |
| `userTablesNotifyGetReturn`               | Object | `IUserTablesNotifyGetReturn`               | `objects.ts` |                                                                                  |
| `userTablesNotifySetReturn`               | Object | `IUserTablesNotifySetReturn`               | `objects.ts` |                                                                                  |
| `userTablesPresenceReturn`                | Object | `IUserTablesPresenceReturn`                | `objects.ts` |                                                                                  |
| `userTablesRowCreateReturn`               | Object | `IUserTablesRowCreateReturn`               | `objects.ts` |                                                                                  |
| `userTablesRowDeleteManyReturn`           | Object | `IUserTablesRowDeleteManyReturn`           | `objects.ts` |                                                                                  |
| `userTablesRowDeleteReturn`               | Object | `IUserTablesRowDeleteReturn`               | `objects.ts` |                                                                                  |
| `userTablesRowEnabledReturn`              | Object | `IUserTablesRowEnabledReturn`              | `objects.ts` |                                                                                  |
| `userTablesRowGetReturn`                  | Object | `IUserTablesRowGetReturn`                  | `objects.ts` |                                                                                  |
| `userTablesRowHistoryReturn`              | Object | `IUserTablesRowHistoryReturn`              | `objects.ts` |                                                                                  |
| `userTablesRowListReturn`                 | Object | `IUserTablesRowListReturn`                 | `objects.ts` |                                                                                  |
| `userTablesRowUpdateReturn`               | Object | `IUserTablesRowUpdateReturn`               | `objects.ts` |                                                                                  |
| `userTablesRuleAddReturn`                 | Object | `IUserTablesRuleAddReturn`                 | `objects.ts` |                                                                                  |
| `userTablesRuleListReturn`                | Object | `IUserTablesRuleListReturn`                | `objects.ts` |                                                                                  |
| `userTablesRuleRemoveReturn`              | Object | `IUserTablesRuleRemoveReturn`              | `objects.ts` |                                                                                  |
| `userTablesSettingsGetReturn`             | Object | `IUserTablesSettingsGetReturn`             | `objects.ts` |                                                                                  |
| `userTablesSettingsSetReturn`             | Object | `IUserTablesSettingsSetReturn`             | `objects.ts` |                                                                                  |
| `userTablesShareCreateReturn`             | Object | `IUserTablesShareCreateReturn`             | `objects.ts` |                                                                                  |
| `userTablesShareListReturn`               | Object | `IUserTablesShareListReturn`               | `objects.ts` |                                                                                  |
| `userTablesSharePublicCreateReturn`       | Object | `IUserTablesSharePublicCreateReturn`       | `objects.ts` |                                                                                  |
| `userTablesSharePublicDeleteReturn`       | Object | `IUserTablesSharePublicDeleteReturn`       | `objects.ts` |                                                                                  |
| `userTablesSharePublicGetReturn`          | Object | `IUserTablesSharePublicGetReturn`          | `objects.ts` |                                                                                  |
| `userTablesSharePublicRowsReturn`         | Object | `IUserTablesSharePublicRowsReturn`         | `objects.ts` |                                                                                  |
| `userTablesSharePublicUpdateReturn`       | Object | `IUserTablesSharePublicUpdateReturn`       | `objects.ts` |                                                                                  |
| `userTablesShareRevokeReturn`             | Object | `IUserTablesShareRevokeReturn`             | `objects.ts` |                                                                                  |
| `userTablesStatsReturn`                   | Object | `IUserTablesStatsReturn`                   | `objects.ts` |                                                                                  |
| `userTablesTrashDiscardReturn`            | Object | `IUserTablesTrashDiscardReturn`            | `objects.ts` |                                                                                  |
| `userTablesTrashEmptyReturn`              | Object | `IUserTablesTrashEmptyReturn`              | `objects.ts` |                                                                                  |
| `userTablesTrashListReturn`               | Object | `IUserTablesTrashListReturn`               | `objects.ts` |                                                                                  |
| `userTablesTrashRestoreReturn`            | Object | `IUserTablesTrashRestoreReturn`            | `objects.ts` |                                                                                  |
| `userTablesUpdateReturn`                  | Object | `IUserTablesUpdateReturn`                  | `objects.ts` |                                                                                  |
| `userUpdateSettingsReturn`                | Object | `IUserUpdateSettingsReturn`                | `objects.ts` |                                                                                  |
| `userUploadAvatarReturn`                  | Object | `IUserUploadAvatarReturn`                  | `objects.ts` |                                                                                  |
| `userUploadTeaserReturn`                  | Object | `IUserUploadTeaserReturn`                  | `objects.ts` |                                                                                  |
| `yesNo_enum`                              | Enum   | `YesNoEnum`                                | `enums.ts`   |                                                                                  |
