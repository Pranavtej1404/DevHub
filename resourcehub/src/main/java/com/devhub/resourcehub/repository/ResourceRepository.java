package com.devhub.resourcehub.repository;

import com.devhub.resourcehub.model.Resource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ResourceRepository extends JpaRepository<Resource, Long> {

    @Query("SELECT r FROM Resource r " +
           "WHERE (:categoryId IS NULL OR r.category.id = :categoryId) " +
           "AND (:searchTerm IS NULL OR LOWER(r.title) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
           "OR LOWER(r.description) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    Page<Resource> findAllWithFilters(@Param("categoryId") Long categoryId,
                                     @Param("searchTerm") String searchTerm,
                                     Pageable pageable);
}
