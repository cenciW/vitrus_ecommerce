import Image from "next/image";
import Link from "next/link";

import { productTable, productVariantTable } from "@/db/schema";
import { formatCentsToBRL } from "@/helpers/money";

interface ProductItemProps {
  product: typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  };
}

const ProductItem = ({ product }: ProductItemProps) => {
  const firstVariant = product.variants[0];

  if (!firstVariant?.imageUrl) {
    return null; // ou um fallback visual
  }

  console.log("typeof", typeof firstVariant.imageUrl);
  console.log("value", firstVariant.imageUrl);

  return (
    <Link href="/" className="flex flex-col gap-4">
      <Image
        src={"/banner01.png"}
        alt={firstVariant.name}
        width={200}
        height={200}
        className="rounded-3xl"
      ></Image>
      <div className="flex flex-col gap-1">
        <p className="tex-sm truncate font-medium">{product.name}</p>
        <p className="text-muted-foreground max-w-[200px] truncate text-xs font-medium">
          {product.description}
        </p>
        <p className="truncate text-sm font-semibold">
          {formatCentsToBRL(firstVariant.priceInCents)}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;
