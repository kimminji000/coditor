package com.e102.ssarchive.project.dto.common;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.fasterxml.jackson.annotation.JsonCreator;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum Award {
    GREAT,
    GOOD;

    @JsonCreator
    public static Award from(String value) {
        if (value == null) {
            return null;
        }

        try {
            return Award.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BusinessException(ErrorCode.BAD_REQUEST_AWARD_TYPE);
        }
    }
}
