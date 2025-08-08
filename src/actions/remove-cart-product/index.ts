"use server";

import { eq } from "drizzle-orm";
import { headers } from "next/headers";

import { db } from "@/db";
import { cartItemTable, cartTable } from "@/db/schema";
import { auth } from "@/lib/auth";

import z from "zod";
import { removeProductFromCartSchema } from "./schema";

export const removeProductFromCart = async (data: z.infer<typeof removeProductFromCartSchema>) => {
  //se o dado nao for valido lança exceção
  removeProductFromCartSchema.parse(data);
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  //se passei daqui significa que o prooduto é valido

  //verificar se a variante ja existe no carrinho
  const cartItem = await db.query.cartItemTable.findFirst({
    where: (cartItem, { eq }) =>
      eq(cartItem.id, data.cartItemId),
    with: {
      cart: true,
    },
  });

  //se existir quero remover a quantidade
  if(!cartItem){
    throw new Error("Cart item not found in cart");
  }
  
  const cartDoesNotBelongToUser = cartItem.cart.userId !== session.user.id;
  
  if(cartDoesNotBelongToUser){
    throw new Error("Unauthorized");
  }


  await db
    .delete(cartItemTable)
    .where(eq(cartItemTable.id, cartItem.id));
};
