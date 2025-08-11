import { useMutation } from "@tanstack/react-query";

import { createShippingAddress } from "@/actions/create-address";

export const createShippingAddressMutationKey = () => {
  return ["create-shipping-address"] as const;
};
export const useCreateShippingAddress = () => {
  return useMutation({
    mutationKey: createShippingAddressMutationKey(),
    mutationFn: createShippingAddress,
  });
};
