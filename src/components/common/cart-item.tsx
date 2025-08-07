import { MinusIcon, PlusIcon, TrashIcon } from "lucide-react";
import Image from "next/image";

import { formatCentsToBRL } from "@/helpers/money";

import { Button } from "../ui/button";

interface CartItemProps {
  id: string;
  productName: string;
  productVariantName: string;
  productVariantImageUrl: string;
  productVariantPriceInCents: number;
  quantity: number;
}

const CartItem = ({
  id,
  productName,
  productVariantName,
  productVariantImageUrl,
  productVariantPriceInCents,
  quantity,
}: CartItemProps) => {
  return (
    <div className="flex items-center justify-between">
      {/* imagem a esquerda */}
      <div className="flex items-center gap-4">
        <Image
          src="/banner01.png"
          alt={productVariantName}
          width={78}
          height={78}
          className="rounded-lg"
        ></Image>
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold">{productName}</p>
          <p className="text-muted-foreground text-xs font-medium">
            {productVariantName}
          </p>
          <div className="flex w-[100px] items-center justify-between rounded-lg border p-1">
            <Button onClick={() => {}} className="h-4 w-4" variant="ghost">
              <MinusIcon />
            </Button>
            <p className="text-xs font-medium">{quantity}</p>
            <Button onClick={() => {}} className="h-4 w-4" variant="ghost">
              <PlusIcon />
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end justify-center gap-1">
        <Button variant={"outline"} size={"icon"}>
          <TrashIcon></TrashIcon>
        </Button>
        <p className="text-sm font-bold">
          {formatCentsToBRL(productVariantPriceInCents)}
        </p>
      </div>
    </div>
  );
};

export default CartItem;
