import Time "mo:core/Time";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

actor {
  type BookingInquiry = {
    name : Text;
    email : Text;
    phone : Text;
    roomType : Text;
    checkIn : Text;
    checkOut : Text;
    guests : Nat;
    specialRequests : Text;
    timestamp : Time.Time;
  };

  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    checkInDate : Text;
    checkOutDate : Text;
    timestamp : Time.Time;
  };

  let bookingInquiries = Map.empty<Text, BookingInquiry>();
  let contactSubmissions = Map.empty<Text, ContactSubmission>();

  public shared ({ caller }) func submitContact(name : Text, email : Text, phone : Text, message : Text, checkInDate : Text, checkOutDate : Text) : async () {
    let id = name.concat(email).concat(Time.now().toText());
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      message;
      checkInDate;
      checkOutDate;
      timestamp = Time.now();
    };
    contactSubmissions.add(id, submission);
  };

  public shared ({ caller }) func submitBookingInquiry(name : Text, email : Text, phone : Text, roomType : Text, checkIn : Text, checkOut : Text, guests : Nat, specialRequests : Text) : async () {
    let id = name.concat(email).concat(Time.now().toText());
    let inquiry : BookingInquiry = {
      name;
      email;
      phone;
      roomType;
      checkIn;
      checkOut;
      guests;
      specialRequests;
      timestamp = Time.now();
    };
    bookingInquiries.add(id, inquiry);
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray();
  };

  public query ({ caller }) func getAllBookingInquiries() : async [BookingInquiry] {
    bookingInquiries.values().toArray();
  };

  public query ({ caller }) func getContactSubmission(id : Text) : async ContactSubmission {
    switch (contactSubmissions.get(id)) {
      case (null) { Runtime.trap("Contact submission not found") };
      case (?submission) { submission };
    };
  };

  public query ({ caller }) func getBookingInquiry(id : Text) : async BookingInquiry {
    switch (bookingInquiries.get(id)) {
      case (null) { Runtime.trap("Booking inquiry not found") };
      case (?inquiry) { inquiry };
    };
  };
};
