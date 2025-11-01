package com.e102.ssarchive.project.entity;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.fasterxml.jackson.annotation.JsonCreator;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum TrackType {
    COMMON,
    SPECIAL,
    SELF_DIRECTED;

    @JsonCreator
    public static TrackType from(String value) {
        if (value == null) {
            return null;
        }

        try {
            return TrackType.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BusinessException(ErrorCode.BAD_REQUEST_TRACK_TYPE);
        }
    }
}
