package com.Makeover.Service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.Makeover.Entity.Booking;
import com.Makeover.Entity.Services;
import com.Makeover.Repository.BookingReposiory;
import com.Makeover.Repository.ServiceRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingReposiory bookingRepository;
    private final ServiceRepository servicesRepository;

    private int toMinutes(String time) {
        String[] p = time.split(":");
        return Integer.parseInt(p[0]) * 60 + Integer.parseInt(p[1]);
    }

   
    private int getServiceDuration(String serviceName) {
        try {
            Services s = servicesRepository.findByName(serviceName);
            if (s == null) return 60;
            int t = s.getTime();
            return t <= 0 ? 60 : t;
        } catch (Exception e) {
            return 60;
        }
    }

    private void checkSlotAvailable(Booking newBooking, Long ignoreId) {
        List<Booking> confirmed = bookingRepository.findByDateAndStatus(newBooking.getDate(), "CONFIRMED");

        int newStart = toMinutes(newBooking.getTime());
        int newDuration = getServiceDuration(newBooking.getService());
        int newEnd = newStart + newDuration;

        if (newEnd > 17 * 60) {
            throw new RuntimeException("Ye service " + newDuration + " min ki hai, 5 PM se pehle khatam nahi hogi! Jaldi ka time chuno");
        }

        for (Booking old : confirmed) {
            if (ignoreId != null && old.getId().equals(ignoreId)) continue;

            int oldStart = toMinutes(old.getTime());
            int oldDuration = getServiceDuration(old.getService());
            int oldEnd = oldStart + oldDuration;

            boolean isOverlap = (newStart < oldEnd) && (oldStart < newEnd);
            if (isOverlap) {
                throw new RuntimeException(
                    "Slot Full Hai! " + old.getTime() + " pe " + old.getService() +
                    " (" + oldDuration + " min) CONFIRMED hai. Uske baad ka time chuno."
                );
            }
        }
    }

    public String createBooking(Booking booking) {
        String time = booking.getTime();
        int hour = Integer.parseInt(time.split(":")[0]);
        if (hour < 11 || hour >= 17) {
            throw new RuntimeException("Booking sirf 11 AM - 5 PM ke beech hai");
        }
        checkSlotAvailable(booking, null);
        boolean alreadyExists = bookingRepository.existsByPhoneAndDateAndService(
            booking.getPhone(), booking.getDate(), booking.getService()
        );
        if (alreadyExists) {
            throw new RuntimeException("Booking Already Exist");
        }
        if (booking.getStatus() == null) {
            booking.setStatus("PENDING");
        }
        bookingRepository.save(booking);
        return "Your Booking is Done";
    }

    public List<String> getBookedSlots(String date) {
        return bookingRepository.findByDate(date).stream()
                .filter(b -> !b.getStatus().equals("CANCELLED"))
                .map(Booking::getTime)
                .toList();
    }

    public List<Booking> getBookingByFilter(String status, String service, String date) {
        if (status != null && service != null && date != null) {
            return bookingRepository.findByStatusAndDate(status, date);
        }
        if (status != null && date != null) {
            return bookingRepository.findByStatusAndDate(status, date);
        }
        if (status != null && service != null) {
            return bookingRepository.findByStatusAndService(status, service);
        }
        if (status != null) {
            return bookingRepository.findByStatus(status);
        }
        if (service != null) {
            return bookingRepository.findByService(service);
        }
        if (date != null) {
            return bookingRepository.findByDate(date);
        }
        return bookingRepository.findAll();
    }

    public List<Booking> getAllBooking() {
        return bookingRepository.findAll();
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Booking not Found by id: " + id));
    }

    public void deleteBooking(Long id) {
        if (!bookingRepository.existsById(id)) {
            throw new RuntimeException("Booking not Found by id: " + id);
        }
        bookingRepository.deleteById(id);
    }

    public Booking updateStatus(Long id, String status) {
        Booking booking = getBookingById(id);
        if ("CONFIRMED".equals(status)) {
            checkSlotAvailable(booking, id);
        }
        booking.setStatus(status);
        return bookingRepository.save(booking);
    }

    public Booking updateBooking(Long id, Booking booking) {
        Booking b = getBookingById(id);
        Booking temp = new Booking();
        temp.setDate(booking.getDate() != null ? booking.getDate() : b.getDate());
        temp.setTime(booking.getTime() != null ? booking.getTime() : b.getTime());
        temp.setService(booking.getService() != null ? booking.getService() : b.getService());
        String newStatus = booking.getStatus() != null ? booking.getStatus() : b.getStatus();
        if ("CONFIRMED".equals(newStatus)) {
            checkSlotAvailable(temp, id);
        }
        b.setCustomerName(booking.getCustomerName());
        b.setStatus(booking.getStatus());
        b.setPhone(booking.getPhone());
        b.setPrice(booking.getPrice());
        b.setService(booking.getService());
        b.setTime(booking.getTime());
        b.setDate(booking.getDate());
        return bookingRepository.save(b);
    }
}