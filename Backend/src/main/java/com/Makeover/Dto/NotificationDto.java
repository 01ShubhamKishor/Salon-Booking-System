package com.Makeover.Dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class NotificationDto {
    private String type;
    private String title;
    private String message;
    private Long bookingId;
    private String customerName;
    private String phone;
    private String service;
    private String date;   // String hi rakha
    private String time;   // String hi rakha
    private String price;  // Double ki jagah String kar diya
    private String status;
}