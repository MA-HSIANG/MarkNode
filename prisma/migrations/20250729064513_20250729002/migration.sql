BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[UserRole] (
    [id] INT NOT NULL IDENTITY(1,1),
    [userId] INT NOT NULL,
    [roleId] INT NOT NULL,
    [status] BIT NOT NULL CONSTRAINT [UserRole_status_df] DEFAULT 1,
    [createTime] DATETIME2 NOT NULL CONSTRAINT [UserRole_createTime_df] DEFAULT CURRENT_TIMESTAMP,
    [updateTime] DATETIME2,
    [updateId] INT,
    CONSTRAINT [UserRole_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [UserRole_userId_roleId_key] UNIQUE NONCLUSTERED ([userId],[roleId])
);

-- CreateTable
CREATE TABLE [dbo].[RoleMenuModule] (
    [id] INT NOT NULL IDENTITY(1,1),
    [menuId] INT NOT NULL,
    [roleId] INT NOT NULL,
    [moduleId] INT NOT NULL,
    [status] BIT NOT NULL CONSTRAINT [RoleMenuModule_status_df] DEFAULT 1,
    [createTime] DATETIME2 NOT NULL CONSTRAINT [RoleMenuModule_createTime_df] DEFAULT CURRENT_TIMESTAMP,
    [updateTime] DATETIME2,
    [updateId] INT,
    CONSTRAINT [RoleMenuModule_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [RoleMenuModule_roleId_menuId_moduleId_key] UNIQUE NONCLUSTERED ([roleId],[menuId],[moduleId])
);

-- AddForeignKey
ALTER TABLE [dbo].[UserRole] ADD CONSTRAINT [UserRole_userId_fkey] FOREIGN KEY ([userId]) REFERENCES [dbo].[User]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[UserRole] ADD CONSTRAINT [UserRole_roleId_fkey] FOREIGN KEY ([roleId]) REFERENCES [dbo].[Role]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[RoleMenuModule] ADD CONSTRAINT [RoleMenuModule_roleId_fkey] FOREIGN KEY ([roleId]) REFERENCES [dbo].[Role]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[RoleMenuModule] ADD CONSTRAINT [RoleMenuModule_moduleId_fkey] FOREIGN KEY ([moduleId]) REFERENCES [dbo].[Module]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
