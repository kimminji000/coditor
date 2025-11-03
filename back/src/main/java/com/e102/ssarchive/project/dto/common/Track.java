package com.e102.ssarchive.project.dto.common;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.fasterxml.jackson.annotation.JsonCreator;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum Track {
    COMMON,
    SPECIAL,
    SELF_DIRECTED;

    @JsonCreator
    public static Track from(String value) {
        if (value == null) {
            return null;
        }

        try {
            return Track.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BusinessException(ErrorCode.BAD_REQUEST_TRACK_TYPE);
        }
    }
}
