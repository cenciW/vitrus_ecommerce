import { eq } from "drizzle-orm"; // Make sure this path is correct for your ORM
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import Header from "@/components/common/header";
import { db } from "@/db";
import { cartTable } from "@/db/schema"; // Make sure this path is correct
import { auth } from "@/lib/auth";

import Addresses from "./components/addresses";

const IdentificationPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user.id) {
    // Handle unauthenticated user
    return redirect("/");
  }

  const cart = await db.query.cartTable.findFirst({
    where: eq(cartTable.userId, session?.user.id),
    with: {
      items: true,
    },
  });

  if (!cart || cart?.items.length === 0) {
    // Handle empty cart
    redirect("/");
  }

  return (
    <>
      <Header />
      <div className="div px-5">
        <Addresses />
      </div>
    </>
  );
};

export default IdentificationPage;
