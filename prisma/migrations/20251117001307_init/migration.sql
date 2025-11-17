-- CreateEnum
CREATE TYPE "TipoUnidad" AS ENUM ('CARPA', 'SOMBRILLA', 'COCHERA');

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Balneario" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "userId" INTEGER,

    CONSTRAINT "Balneario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cliente" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "dni" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "balnearioId" INTEGER,

    CONSTRAINT "Cliente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UnidadDeSombra" (
    "id" SERIAL NOT NULL,
    "tipo" "TipoUnidad" NOT NULL,
    "precioDia" DOUBLE PRECISION NOT NULL,
    "ocupada" BOOLEAN NOT NULL DEFAULT false,
    "balnearioId" INTEGER,

    CONSTRAINT "UnidadDeSombra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Alquiler" (
    "id" SERIAL NOT NULL,
    "clienteId" INTEGER NOT NULL,
    "unidadDeSombraId" INTEGER NOT NULL,
    "dias" INTEGER NOT NULL,
    "fechaInicio" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fechaFin" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Alquiler_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Balneario_userId_key" ON "Balneario"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Cliente_dni_key" ON "Cliente"("dni");

-- AddForeignKey
ALTER TABLE "Balneario" ADD CONSTRAINT "Balneario_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cliente" ADD CONSTRAINT "Cliente_balnearioId_fkey" FOREIGN KEY ("balnearioId") REFERENCES "Balneario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UnidadDeSombra" ADD CONSTRAINT "UnidadDeSombra_balnearioId_fkey" FOREIGN KEY ("balnearioId") REFERENCES "Balneario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Alquiler" ADD CONSTRAINT "Alquiler_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "Cliente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Alquiler" ADD CONSTRAINT "Alquiler_unidadDeSombraId_fkey" FOREIGN KEY ("unidadDeSombraId") REFERENCES "UnidadDeSombra"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
