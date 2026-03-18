import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BookingInquiry {
    checkIn: string;
    name: string;
    specialRequests: string;
    email: string;
    timestamp: Time;
    checkOut: string;
    phone: string;
    guests: bigint;
    roomType: string;
}
export type Time = bigint;
export interface ContactSubmission {
    name: string;
    checkInDate: string;
    email: string;
    message: string;
    timestamp: Time;
    checkOutDate: string;
    phone: string;
}
export interface backendInterface {
    getAllBookingInquiries(): Promise<Array<BookingInquiry>>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getBookingInquiry(id: string): Promise<BookingInquiry>;
    getContactSubmission(id: string): Promise<ContactSubmission>;
    submitBookingInquiry(name: string, email: string, phone: string, roomType: string, checkIn: string, checkOut: string, guests: bigint, specialRequests: string): Promise<void>;
    submitContact(name: string, email: string, phone: string, message: string, checkInDate: string, checkOutDate: string): Promise<void>;
}
