package com.isolative.backend.notification;

import com.isolative.backend.entity.ServiceEnquiry;

public interface NotificationDispatcher {

    EmailNotificationResult dispatchEnquiryNotification(ServiceEnquiry enquiry);

    byte[] generateEnquiryPdf(ServiceEnquiry enquiry);

    String getDeliveryStatusOrPending(String enquiryId);
}
