package com.estore.estoreProject.review.repository;

import com.estore.estoreProject.review.entity.Review;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ReviewRepository extends MongoRepository<Review, String> {

    List<Review> findByProductId(Long productId);

    List<Review> findByUserId(Long userId);
}
