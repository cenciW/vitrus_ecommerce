import { ShoppingBasketIcon } from "lucide-react";

import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";

export const Cart = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <SheetContent>
          <Button variant="outline" size="icon">
            <ShoppingBasketIcon />
          </Button>
        </SheetContent>
      </SheetTrigger>
    </Sheet>
  );
};
