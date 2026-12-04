package com.Makeover.Controller;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.Makeover.Entity.Booking;
import com.Makeover.Service.BookingService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/booking")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    public ResponseEntity<String> create(@RequestBody Booking booking) {
        String result = bookingService.createBooking(booking);
        return ResponseEntity.status(201).body(result);
    }

  
    @GetMapping
    public ResponseEntity<List<Booking>> getBooking(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String service,
            @RequestParam(required = false) String date) {

        List<Booking> bookings = bookingService.getBookingByFilter(status, service, date);
        return ResponseEntity.ok(bookings);
    }

    // ✅  Kaun sa slot full hai, ye batayega
    // URL: /api/booking/slots?date=2026-12-05
    @GetMapping("/slots")
    public ResponseEntity<List<String>> getBookedSlots(@RequestParam String date) {
        return ResponseEntity.ok(bookingService.getBookedSlots(date));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.getBookingById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBooking(@PathVariable Long id) {
        bookingService.deleteBooking(id);
        return ResponseEntity.ok("Deleted");
    }

    @PutMapping("/{id}")
    public ResponseEntity<Booking> updateBooking(@PathVariable Long id, @RequestBody Booking booking) {
        return ResponseEntity.ok(bookingService.updateBooking(id, booking));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Booking> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(bookingService.updateStatus(id, status));
    }
}