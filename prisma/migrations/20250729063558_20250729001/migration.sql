BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[User] (
    [id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(1000) NOT NULL,
    [loginName] NVARCHAR(1000) NOT NULL,
    [password] NVARCHAR(1000) NOT NULL,
    [enable] BIT NOT NULL CONSTRAINT [User_enable_df] DEFAULT 1,
    [status] BIT NOT NULL CONSTRAINT [User_status_df] DEFAULT 1,
    [CreateId] INT NOT NULL,
    [createTime] DATETIME2 NOT NULL CONSTRAINT [User_createTime_df] DEFAULT CURRENT_TIMESTAMP,
    [updateTime] DATETIME2,
    [updateId] INT,
    CONSTRAINT [User_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[Menu] (
    [id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(1000) NOT NULL,
    [title] NVARCHAR(1000),
    [path] NVARCHAR(1000) NOT NULL,
    [parentId] INT,
    [moduleId] INT,
    [icon] NVARCHAR(1000),
    [enable] BIT NOT NULL CONSTRAINT [Menu_enable_df] DEFAULT 1,
    [status] BIT NOT NULL CONSTRAINT [Menu_status_df] DEFAULT 1,
    [createTime] DATETIME2 NOT NULL CONSTRAINT [Menu_createTime_df] DEFAULT CURRENT_TIMESTAMP,
    [updateTime] DATETIME2,
    [updateId] INT,
    CONSTRAINT [Menu_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[Module] (
    [id] INT NOT NULL IDENTITY(1,1),
    [linkUrl] NVARCHAR(1000) NOT NULL,
    [enable] BIT NOT NULL CONSTRAINT [Module_enable_df] DEFAULT 1,
    [status] BIT NOT NULL CONSTRAINT [Module_status_df] DEFAULT 1,
    [createTime] DATETIME2 NOT NULL CONSTRAINT [Module_createTime_df] DEFAULT CURRENT_TIMESTAMP,
    [updateTime] DATETIME2,
    [updateId] INT,
    CONSTRAINT [Module_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[Role] (
    [id] INT NOT NULL IDENTITY(1,1),
    [code] NVARCHAR(1000) NOT NULL,
    [name] NVARCHAR(1000) NOT NULL,
    [enable] BIT NOT NULL CONSTRAINT [Role_enable_df] DEFAULT 1,
    [status] BIT NOT NULL CONSTRAINT [Role_status_df] DEFAULT 1,
    [createTime] DATETIME2 NOT NULL CONSTRAINT [Role_createTime_df] DEFAULT CURRENT_TIMESTAMP,
    [updateTime] DATETIME2,
    [updateId] INT,
    CONSTRAINT [Role_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Role_code_key] UNIQUE NONCLUSTERED ([code])
);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
