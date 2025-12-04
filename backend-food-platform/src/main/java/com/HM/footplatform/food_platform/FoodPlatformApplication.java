package com.HM.footplatform.food_platform;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication()
public class FoodPlatformApplication {
	public static void main(String[] args) {
		SpringApplication.run(FoodPlatformApplication.class, args);
	}
}
