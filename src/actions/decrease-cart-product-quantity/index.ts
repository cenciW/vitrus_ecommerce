"use server";

import { decreaseCartProductQuantitySchema } from "./schema";


import { eq } from "drizzle-orm";
import { headers } from "next/headers";

import { db } from "@/db";
import { cartItemTable, cartTable } from "@/db/schema";
import { auth } from "@/lib/auth";

import z from "zod";

export const decreaseCartProductQuantity = async (data: z.infer<typeof decreaseCartProductQuantitySchema>) => {
  //se o dado nao for valido lança exceção
  decreaseCartProductQuantitySchema.parse(data);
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

  //se a quantidade for 1, quero remover o item
  if(cartItem.quantity === 1){
    await db
      .delete(cartItemTable)
      .where(eq(cartItemTable.id, cartItem.id));
    return;
  }

  await db
    .update(cartItemTable)
    .set({
      quantity: cartItem.quantity - 1,
    })
    .where(eq(cartItemTable.id, cartItem.id));
};
