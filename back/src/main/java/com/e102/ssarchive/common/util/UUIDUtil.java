package com.e102.ssarchive.common.util;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import java.util.UUID;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Component
@Slf4j
public class UUIDUtil {
  public static UUID stringToUuid(String uuidString) {
    try {
      return UUID.fromString(uuidString);
    } catch (IllegalArgumentException | NullPointerException e) {
      log.error("유효하지 않는 uuid. UuidString: {}", uuidString, e);
      throw new BusinessException(ErrorCode.INVALID_INPUT_UUID);
    }
  }

}
