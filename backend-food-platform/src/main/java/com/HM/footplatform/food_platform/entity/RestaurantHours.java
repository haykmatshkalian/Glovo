package com.HM.footplatform.food_platform.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.io.Serializable;
import java.time.LocalTime;


@Entity
@Table(name = "restaurant_hours")
public class RestaurantHours {

/*
    restaurant_id BIGINT NOT NULL,
    day_of_week VARCHAR(10) NOT NULL,
    open_time TIME NOT NULL,
    close_time TIME NOT NULL,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(restaurant_id),
    PRIMARY KEY (restaurant_id, day_of_week),
    CHECK (day_of_week IN ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'))
*/


    @EmbeddedId
    private RestaurantHoursId id;

    @NotNull
    @Column(name = "open_time", nullable = false)
    private LocalTime openTime;

    @NotNull
    @Column(name = "close_time", nullable = false)
    private LocalTime closeTime;

    public RestaurantHoursId getId() {
        return id;
    }

    public void setId(RestaurantHoursId id) {
        this.id = id;
    }

    public LocalTime getOpenTime() {
        return openTime;
    }

    public void setOpenTime(LocalTime openTime) {
        this.openTime = openTime;
    }

    public LocalTime getCloseTime() {
        return closeTime;
    }

    public void setCloseTime(LocalTime closeTime) {
        this.closeTime = closeTime;
    }

    @Embeddable
    public static class RestaurantHoursId implements Serializable {
        @ManyToOne
        @JoinColumn(name = "restaurant_id")
        private Restaurant restaurant;

        @Column(name = "day_of_week")
        private String dayOfWeek;

        public RestaurantHoursId() {}

        public RestaurantHoursId(Restaurant restaurant, String dayOfWeek) {
            this.restaurant = restaurant;
            this.dayOfWeek = dayOfWeek;
        }

        public Restaurant getRestaurant() {
            return restaurant;
        }

        public void setRestaurant(Restaurant restaurant) {
            this.restaurant = restaurant;
        }

        public String getDayOfWeek() {
            return dayOfWeek;
        }

        public void setDayOfWeek(String dayOfWeek) {
            this.dayOfWeek = dayOfWeek;
        }

        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (!(o instanceof RestaurantHoursId)) return false;
            RestaurantHoursId that = (RestaurantHoursId) o;
            return restaurant.getRestaurantId().equals(that.restaurant.getRestaurantId()) &&
                    dayOfWeek.equals(that.dayOfWeek);
        }

        @Override
        public int hashCode() {
            return restaurant.getRestaurantId().hashCode() * 31 + dayOfWeek.hashCode();
        }
    }
}
