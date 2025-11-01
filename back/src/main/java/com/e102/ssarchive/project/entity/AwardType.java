package com.e102.ssarchive.project.entity;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.fasterxml.jackson.annotation.JsonCreator;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum AwardType {
    GREAT,
    GOOD;

    @JsonCreator
    public static AwardType from(String value) {
        if (value == null) {
            return null;
        }

        try {
            return AwardType.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BusinessException(ErrorCode.BAD_REQUEST_AWARD_TYPE);
        }
    }
}
