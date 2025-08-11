"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { shippingAddressTable } from "@/db/schema";
import { auth } from "@/lib/auth";

import { CreateShippingAddressSchema } from "./schema";

export const createShippingAddress = async (
  data: CreateShippingAddressSchema,
) => {
  // Normaliza para apenas números
  const normalizedData = {
    ...data,
    cpf: data.cpf.replace(/\D/g, ""),
    phone: data.phone.replace(/\D/g, ""),
    cep: data.cep.replace(/\D/g, ""),
  };

  // Validação: CPF 11 dígitos, phone 11 dígitos, cep 8 dígitos
  if (normalizedData.cpf.length !== 11) throw new Error("CPF inválido");
  if (normalizedData.phone.length !== 11)
    throw new Error("Celular é obrigatório");
  if (normalizedData.cep.length !== 8) throw new Error("CEP é obrigatório");

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/authentication");
  }

  const [shippingAddress] = await db
    .insert(shippingAddressTable)
    .values({
      userId: session.user.id,
      recepientName: data.fullName,
      cpfOrCnpj: normalizedData.cpf,
      email: data.email,
      phone: normalizedData.phone,
      number: data.number,
      street: data.address,
      complement: data.complement,
      neighborhood: data.neighborhood,
      city: data.city,
      state: data.state,
      zipcode: normalizedData.cep,
      country: "Brasil",
    })
    .returning();

  return shippingAddress;
};
