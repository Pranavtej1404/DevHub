package com.devhub.resourcehub.service;

import com.devhub.resourcehub.dto.ResourceRequest;
import com.devhub.resourcehub.dto.ResourceResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ResourceService {
    ResourceResponse createResource(ResourceRequest request);
    Page<ResourceResponse> getAllResources(Long categoryId, String searchTerm, Pageable pageable);
    ResourceResponse getResourceById(Long id);
    ResourceResponse updateResource(Long id, ResourceRequest request);
    void deleteResource(Long id);
}
