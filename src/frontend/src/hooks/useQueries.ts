import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequests: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function useSubmitBooking() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: BookingFormData) => {
      if (!actor) throw new Error("Not connected to network");
      return actor.submitBookingInquiry(
        data.name,
        data.email,
        data.phone,
        data.roomType,
        data.checkIn,
        data.checkOut,
        BigInt(data.guests),
        data.specialRequests,
      );
    },
  });
}

export function useSubmitContact() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: ContactFormData) => {
      if (!actor) throw new Error("Not connected to network");
      return actor.submitContact(
        data.name,
        data.email,
        data.phone,
        data.message,
        "",
        "",
      );
    },
  });
}
