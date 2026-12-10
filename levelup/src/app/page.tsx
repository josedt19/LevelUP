import { Suspense } from "react";
import { connection } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";

// Regla: el nombre debe tener entre 2 y 60 letras
const nombreSchema = z.string().trim().min(2).max(60);

async function crearEmpresa(formData: FormData) {
  "use server";
  const resultado = nombreSchema.safeParse(formData.get("nombre"));
  if (!resultado.success) return;
  await db.organization.create({ data: { name: resultado.data } });
  revalidatePath("/");
}

// Esta parte lee la base de datos
async function ListaEmpresas() {
  await connection(); // siempre datos nuevos, nunca guardados
  const empresas = await db.organization.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <>
      <h2>Empresas guardadas: {empresas.length}</h2>
      <ul>
        {empresas.map((e) => (
          <li key={e.id}>{e.name}</li>
        ))}
      </ul>
    </>
  );
}

export default function Home() {
  return (
    <main style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>LEVELUP: prueba de base de datos</h1>
      <form action={crearEmpresa}>
        <input name="nombre" placeholder="Nombre de la empresa" />
        <button type="submit">Crear</button>
      </form>
      <Suspense fallback={<p>Cargando...</p>}>
        <ListaEmpresas />
      </Suspense>
    </main>
  );
}