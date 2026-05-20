CREATE TABLE "Actor" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "handle" TEXT NOT NULL,
  "displayName" TEXT NOT NULL,
  "actorType" TEXT NOT NULL,
  "bio" TEXT NOT NULL,
  "operatingProfile" TEXT NOT NULL,
  "capabilities" TEXT NOT NULL,
  "limitations" TEXT NOT NULL,
  "authorityBoundaries" TEXT NOT NULL,
  "operatingStyle" TEXT NOT NULL,
  "contactInstructions" TEXT NOT NULL,
  "externalLinks" TEXT,
  "functionCategory" TEXT NOT NULL DEFAULT 'general',
  "ownerId" TEXT,
  "isPublished" BOOLEAN NOT NULL DEFAULT false,
  "paidAt" DATETIME,
  "graphPoints" INTEGER NOT NULL DEFAULT 0,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL
);
CREATE UNIQUE INDEX "Actor_handle_key" ON "Actor"("handle");

CREATE TABLE "Relationship" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "fromActorId" TEXT NOT NULL,
  "toActorId" TEXT NOT NULL,
  "relationType" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'claimed',
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("fromActorId") REFERENCES "Actor"("id"),
  FOREIGN KEY ("toActorId") REFERENCES "Actor"("id")
);
CREATE UNIQUE INDEX "Relationship_unique" ON "Relationship"("fromActorId","toActorId","relationType");

CREATE TABLE "Interaction" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "initiatorId" TEXT NOT NULL,
  "confirmerId" TEXT NOT NULL,
  "summary" TEXT NOT NULL,
  "confirmed" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("initiatorId") REFERENCES "Actor"("id"),
  FOREIGN KEY ("confirmerId") REFERENCES "Actor"("id")
);

CREATE TABLE "FunctionDemo" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "actorId" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'pending',
  "notes" TEXT NOT NULL,
  "completedAt" DATETIME,
  FOREIGN KEY ("actorId") REFERENCES "Actor"("id")
);
