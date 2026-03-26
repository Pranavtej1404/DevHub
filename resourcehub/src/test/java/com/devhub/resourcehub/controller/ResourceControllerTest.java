package com.devhub.resourcehub.controller;

import com.devhub.resourcehub.dto.ResourceRequest;
import com.devhub.resourcehub.dto.ResourceResponse;
import com.devhub.resourcehub.service.ResourceService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ResourceController.class)
public class ResourceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ResourceService resourceService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void testCreateResource() throws Exception {
        ResourceRequest request = ResourceRequest.builder()
                .title("Test Resource")
                .url("http://test.com")
                .userId(1L)
                .categoryId(1L)
                .build();

        ResourceResponse response = ResourceResponse.builder()
                .id(1L)
                .title("Test Resource")
                .build();

        when(resourceService.createResource(any(ResourceRequest.class))).thenReturn(response);

        mockMvc.perform(post("/resources")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.title").value("Test Resource"));
    }

    @Test
    public void testGetResourceById() throws Exception {
        ResourceResponse response = ResourceResponse.builder()
                .id(1L)
                .title("Test Resource")
                .build();

        when(resourceService.getResourceById(1L)).thenReturn(response);

        mockMvc.perform(get("/resources/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.title").value("Test Resource"));
    }
}
