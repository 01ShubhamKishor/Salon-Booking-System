package com.Makeover.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Makeover.Entity.Booking;

public interface BookingReposiory extends JpaRepository<Booking, Long> {
	
	public List<Booking> findByStatusAndDate(String status, String date);
	public List<Booking> findByStatusAndService(String status,String service);
	public List<Booking> findByStatus(String status);
	public List<Booking> findByDate(String date);
    public Boolean	existsByPhoneAndDateAndService(String phone, String date, String service);
    public boolean  existsById(Long id);
	public boolean existsByDateAndTimeAndStatusNot(String date, String time, String string);
	public List<Booking> findByService(String service);
	 List<Booking> findByDateAndStatus(String date, String status);
	 
	    
}
