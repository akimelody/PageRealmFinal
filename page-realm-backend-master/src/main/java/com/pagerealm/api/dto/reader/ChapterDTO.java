package com.pagerealm.api.dto.reader;

public record ChapterDTO(
	    Long chapterId,
	    int idx,
	    String title,
	    int firstPageNo,
	    int lastPageNo
	) {}

