package com.adaptiq.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class AdaptIqApplication {

	public static void main(String[] args) {
		SpringApplication.run(AdaptIqApplication.class, args);
	}

}
