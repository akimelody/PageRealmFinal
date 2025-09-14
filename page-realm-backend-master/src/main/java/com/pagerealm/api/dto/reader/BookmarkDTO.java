package com.pagerealm.api.dto.reader;

public record BookmarkDTO(
	    Long id,
	    int pageNo,
	    String title,
	    String updatedAt
	) {}
